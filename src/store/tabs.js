import { reactive, computed } from 'vue'
import { resolveMicro } from '../config/apps'
import { unmountApp, hasApp } from './micro'

const HOME_TAB = {
  key: '/home',
  title: '首页',
  compName: 'HomePage',
  keepAlive: true,
  pinned: true,
  closable: false,
  type: 'main',
}

export const tabState = reactive({
  tabs: [{ ...HOME_TAB }],
  activeKey: '/home',
  prevKey: '',
  revision: 0,
  events: [],
  // 全局守卫开关（对应原站「全局 beforeClose / beforeLeave」演示）
  globalBeforeClose: false,
  globalBeforeLeave: false,
})

function touch() {
  tabState.revision += 1
}

export function nextId(prefix = 'tab') {
  return `${prefix}-${Math.random().toString(36).slice(2, 7)}`
}

export function logEvent(type, payload) {
  tabState.events.unshift({ type, payload, at: new Date().toLocaleTimeString('zh-CN', { hour12: false }) })
  if (tabState.events.length > 40) tabState.events.pop()
}

function mainMeta(route) {
  const last = route.matched[route.matched.length - 1]
  const comp = last?.components?.default
  const compName = comp?.name || comp?.__name || String(route.name || '')
  return {
    title: route.meta?.title || route.path,
    compName,
    keepAlive: route.meta?.keepAlive !== false,
    type: 'main',
  }
}

function microMeta(route) {
  const micro = resolveMicro(route.path)
  if (!micro) return { title: '微应用', compName: 'MicroHost', keepAlive: false, type: 'micro' }
  return {
    title: micro.pageMeta.title,
    compName: 'MicroHost',
    keepAlive: false,
    type: 'micro',
    appName: micro.app.name,
    appTitle: micro.app.title,
    pagePath: `/${micro.page}`,
  }
}

export function tabMetaFor(route) {
  return route.name === 'MicroApp' ? microMeta(route) : mainMeta(route)
}

// 同 path 同 query 视为同一个页签（viewProps 相同则复用）
export function syncTab(route, from) {
  if (!route.matched || !route.matched.length) return
  if (route.path === '/') return
  const key = route.fullPath || route.path
  const meta = tabMetaFor(route)
  const idx = tabState.tabs.findIndex((t) => t.key === key)
  if (idx === -1) {
    tabState.tabs.push({
      key,
      title: meta.title,
      compName: meta.compName,
      keepAlive: meta.keepAlive,
      type: meta.type,
      appName: meta.appName,
      appTitle: meta.appTitle,
      pagePath: meta.pagePath,
      pinned: key === '/home',
      closable: key !== '/home',
      singleton: false,
      noDrag: false,
      sourceKey: null,
      createdAt: Date.now(),
    })
  } else {
    const tab = tabState.tabs[idx]
    tab.title = meta.title
    tab.keepAlive = meta.keepAlive
    tab.type = meta.type
    tab.appName = meta.appName
    tab.pagePath = meta.pagePath
  }
  if (tabState.activeKey !== key) tabState.prevKey = tabState.activeKey
  tabState.activeKey = key
  touch()
}

export const keepAliveInclude = computed(() =>
  tabState.tabs.filter((t) => t.keepAlive && t.compName).map((t) => t.compName)
)

export const activeTab = computed(() => tabState.tabs.find((t) => t.key === tabState.activeKey) || null)

export function findTab(key) {
  return tabState.tabs.find((t) => t.key === key) || null
}

export function openTab(router, path, extra = {}) {
  const idx = tabState.tabs.findIndex((t) => t.key === path)
  if (idx !== -1 && (tabState.tabs[idx].singleton || extra.singleton)) {
    router.push(path)
    return
  }
  router.push(path)
  if (extra.sourceKey) {
    // 页签创建时机在 afterEach，这里等一拍补 sourceId
    requestAnimationFrame(() => {
      const tab = findTab(path)
      if (tab) tab.sourceKey = extra.sourceKey
    })
  }
}

// 某个微应用的最后一个页签被关掉时，才真正 unmount 实例
function cleanupMicro() {
  ;['app1', 'app2', 'app3', 'app4'].forEach((name) => {
    if (!hasApp(name)) return
    const still = tabState.tabs.some((t) => t.type === 'micro' && t.appName === name)
    if (!still) unmountApp(name)
  })
}

export function closeTab(router, key = tabState.activeKey) {
  const idx = tabState.tabs.findIndex((t) => t.key === key)
  if (idx === -1) return false
  if (!tabState.tabs[idx].closable) return false
  tabState.tabs.splice(idx, 1)
  touch()
  cleanupMicro()
  logEvent('closeTab', key)
  if (tabState.activeKey === key) {
    const neighbor = tabState.tabs[idx] || tabState.tabs[idx - 1] || tabState.tabs[0]
    router.push(neighbor ? neighbor.key : '/home')
  }
  return true
}

export function closeOthers(router, key = tabState.activeKey) {
  tabState.tabs = tabState.tabs.filter((t) => t.pinned || t.key === key)
  touch()
  cleanupMicro()
  if (!tabState.tabs.some((t) => t.key === tabState.activeKey)) router.push(key)
}

export function closeAll(router) {
  tabState.tabs = tabState.tabs.filter((t) => t.pinned)
  touch()
  cleanupMicro()
  if (!tabState.tabs.some((t) => t.key === tabState.activeKey)) router.push('/home')
}

export function refreshTab(router, key = tabState.activeKey) {
  // 通过 revision 触内容区重建（no-cache 的语义；保活页签刷新会重建实例）
  tabState.revision += 7
  logEvent('refreshTab', key)
  router.replace({ path: '/home' })
  setTimeout(() => router.replace(key), 0)
}

export function pinTab(key = tabState.activeKey) {
  const t = findTab(key)
  if (t) {
    t.pinned = !t.pinned
    touch()
  }
}

export function lockTab(key = tabState.activeKey) {
  const t = findTab(key)
  if (t && !t.pinned) {
    t.closable = !t.closable
    touch()
  }
}

export function moveTab(key = tabState.activeKey, dir = 1) {
  const idx = tabState.tabs.findIndex((t) => t.key === key)
  if (idx === -1) return
  const target = idx + dir
  if (target < 0 || target >= tabState.tabs.length) return
  if (tabState.tabs[idx].noDrag || tabState.tabs[target].noDrag) return
  const [tab] = tabState.tabs.splice(idx, 1)
  tabState.tabs.splice(target, 0, tab)
  touch()
}

export function renameTab(key, title) {
  const t = findTab(key)
  if (t && title) {
    t.title = title
    touch()
  }
}

export function goBack(router) {
  const target = tabState.prevKey
  if (target && findTab(target)) router.push(target)
}
