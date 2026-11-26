import { reactive } from 'vue'
import { loadMicroApp } from 'qiankun'
import { appUrl } from '../config/apps'

// 每个微应用只有一个 qiankun 实例。
// 激活时把容器 append 到当前页签的插槽，失活时把容器停放到 body 下的「隐藏停车场」，
// 实例始终保持 MOUNTED，因此页面状态与子应用内部 keep-alive 都不会丢。
const registry = new Map()
let parking = null

export const microState = reactive({})

// 调试用：window.__QK__ 里能看到实例与挂载状态
if (typeof window !== 'undefined') {
  window.__QK__ = { microState, registry }
}

function getParking() {
  if (!parking) {
    parking = document.createElement('div')
    parking.id = 'qiankun-parking'
    parking.setAttribute('aria-hidden', 'true')
    parking.style.cssText =
      'position:fixed;left:-100000px;top:0;width:1200px;height:800px;overflow:hidden;pointer-events:none;'
    document.body.appendChild(parking)
  }
  return parking
}

export function hasApp(name) {
  return registry.has(name)
}

export function ensureApp(name, { pagePath, onRoute }) {
  if (registry.has(name)) {
    const rec = registry.get(name)
    if (pagePath && rec.pagePath !== pagePath) {
      rec.pagePath = pagePath
      rec.microApp.update && rec.microApp.update({ path: pagePath })
    }
    return rec
  }

  const container = document.createElement('div')
  container.className = 'micro-container'
  container.style.cssText = 'height:100%;width:100%;'
  getParking().appendChild(container)

  microState[name] = { status: 'loading', error: null }

  const microApp = loadMicroApp(
    {
      name,
      entry: appUrl(name),
      container,
      props: {
        path: pagePath,
        onRoute: (payload) => onRoute && onRoute(name, payload),
      },
    },
    {
      // App3 是 Vue2 运行时编译包，proxy 沙箱下 mountPromise 不会 settle，只能关沙箱；
      // 其余子应用用 proxy 沙箱，避免多个 UMD 包在同一全局词法作用域里互相冲突。
      sandbox: name === 'app3' ? false : { experimentalStyleIsolation: false },
      singular: false,
    }
  )

  const rec = { name, container, microApp, pagePath }
  registry.set(name, rec)

  // 兜底：个别子应用 mountPromise 迟迟不 settle，但 DOM 已经渲染出来时也算挂载成功
  const fallback = setTimeout(() => {
    if (microState[name] && microState[name].status === 'loading') {
      const root = container.querySelector('div[id$="-root"]')
      if (root && root.children.length) microState[name] = { status: 'mounted', error: null }
    }
  }, 1200)

  Promise.resolve(microApp.mountPromise)
    .then(() => {
      clearTimeout(fallback)
      microState[name] = { status: 'mounted', error: null }
    })
    .catch((err) => {
      microState[name] = { status: 'error', error: err && err.message ? err.message : String(err) }
    })

  return rec
}

export function attachApp(name, hostEl) {
  const rec = registry.get(name)
  if (!rec || !hostEl) return
  hostEl.appendChild(rec.container)
}

export function parkApp(name) {
  const rec = registry.get(name)
  if (!rec) return
  getParking().appendChild(rec.container)
}

export function updatePath(name, pagePath) {
  const rec = registry.get(name)
  if (!rec) return
  rec.pagePath = pagePath
  if (rec.microApp.update) rec.microApp.update({ path: pagePath })
}

export function unmountApp(name) {
  const rec = registry.get(name)
  if (!rec) return
  try {
    rec.microApp.unmount && rec.microApp.unmount()
  } catch (e) {
    console.warn('[qiankun2] unmount failed', name, e)
  }
  rec.container.remove()
  registry.delete(name)
  delete microState[name]
}

export function unmountIfUnused(name) {
  const rec = registry.get(name)
  if (!rec) return
  rec.microApp.unmount && rec.microApp.unmount()
  rec.container.remove()
  registry.delete(name)
  delete microState[name]
}

export function appStatus(name) {
  return microState[name] || { status: 'idle', error: null }
}
