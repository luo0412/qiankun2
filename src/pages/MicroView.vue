<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { resolveMicro } from '../config/apps'
import { ensureApp, attachApp, parkApp, updatePath, appStatus, unmountApp } from '../store/micro'
import { tabState } from '../store/tabs'

const route = useRoute()
const host = ref(null)

const micro = computed(() => resolveMicro(route.path))
const app = computed(() => micro.value?.app || null)
// 页签上的 query 也要下发给子应用（/micro/app2/about?id=123 → /about?id=123）
const pagePath = computed(() => {
  if (!micro.value) return '/'
  const from = route.fullPath
  const rest = from.replace(/^\/micro\/[^/]+/, '')
  return rest || '/' + micro.value.page
})
const status = computed(() => (app.value ? appStatus(app.value.name) : { status: 'idle', error: null }))

function tabOf() {
  return tabState.tabs.find((t) => t.key === route.fullPath) || null
}

function onRoute(name, payload) {
  const tab = tabOf()
  if (!tab || !payload) return
  if (payload.title) tab.title = payload.title
  if (payload.path) tab.pagePath = payload.path
}

// 关键：卸载时必须用「挂载时」的 app 名，不能读响应式的 app.value（切页后它已经变成新应用）
let mountedName = null

onMounted(() => {
  if (!app.value) return
  mountedName = app.value.name
  ensureApp(mountedName, { pagePath: pagePath.value, onRoute })
  attachApp(mountedName, host.value)
})

onUnmounted(() => {
  if (!mountedName) return
  parkApp(mountedName)
})

watch(
  () => pagePath.value,
  (path) => {
    if (app.value) updatePath(app.value.name, path)
  }
)

defineExpose({ unmountApp })
</script>

<template>
  <div class="micro-wrap">
    <div v-if="app" class="micro-head">
      <span class="micro-head__badge">{{ app.badge }}</span>
      <strong>{{ app.title }}</strong>
      <span class="micro-head__state" :class="`is-${status.status}`">
        {{
          status.status === 'loading'
            ? '正在挂载…'
            : status.status === 'error'
              ? '挂载失败'
              : 'MOUNTED · 实例保活'
        }}
      </span>
      <span class="micro-head__page">{{ pagePath }}</span>
    </div>

    <div ref="host" class="micro-host">
      <div v-if="status.status === 'loading'" class="micro-loading">
        <span class="spinner" />
        <span>正在加载 {{ app?.title }} …</span>
      </div>
      <div v-else-if="status.status === 'error'" class="micro-loading is-error">
        <span>加载失败：{{ status.error }}</span>
      </div>
    </div>
  </div>
</template>
