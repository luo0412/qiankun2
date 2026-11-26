<script setup>
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import ShellSidebar from './components/ShellSidebar.vue'
import TabBar from './components/TabBar.vue'
import DebugPanel from './components/DebugPanel.vue'
import { syncTab, keepAliveInclude, tabState } from './store/tabs'
import { themeState } from './store/theme'
import { authState } from './store/auth'
import { resolveMicro } from './config/apps'

const route = useRoute()
const router = useRouter()
const navOpen = ref(false)

router.afterEach((to, from, failure) => {
  if (failure) return
  syncTab(to, from)
})
syncTab(router.currentRoute.value)

const crumb = computed(() => {
  if (route.name === 'MicroApp') {
    const m = resolveMicro(route.path)
    if (m) return { group: m.app.title, title: m.pageMeta.title }
  }
  return { group: '主应用', title: route.meta.title || '首页' }
})

// 微应用页签用 fullPath 做 key：切页签时内容区重建，容器被搬运到新插槽，实例不重建
const contentKey = computed(() =>
  route.name === 'MicroApp' ? `micro-host-${route.fullPath}` : route.path
)

const statusLabel = computed(() => {
  if (authState.status === 'valid') return '已登录'
  if (authState.status === 'expired') return '登录已过期'
  if (authState.status === '401') return '401'
  return '未登录'
})
</script>

<template>
  <div class="layout" :class="{ 'is-dark': themeState.dark, 'is-gray': themeState.gray }">
    <ShellSidebar :open="navOpen" @navigate="navOpen = false" />
    <div v-if="navOpen" class="nav-mask" @click="navOpen = false" />

    <div class="layout__main">
      <header class="shell-header">
        <div class="shell-header__left">
          <button class="icon-btn burger" title="菜单" @click="navOpen = true">☰</button>
          <div class="crumbs">
            <span class="crumbs__group">{{ crumb.group }}</span>
            <span class="crumbs__sep">/</span>
            <strong>{{ crumb.title }}</strong>
          </div>
        </div>
        <div class="shell-header__right">
          <span class="auth-pill" :class="`auth-${authState.status}`">{{ statusLabel }}</span>
          <button class="icon-btn" :title="themeState.dark ? '切换到浅色' : '切换到深色'" @click="themeState.dark = !themeState.dark; document.documentElement.classList.toggle('dark', themeState.dark)">
            {{ themeState.dark ? '☾' : '☀' }}
          </button>
          <span class="avatar">演</span>
        </div>
      </header>

      <TabBar />

      <main class="shell-content">
        <RouterView v-slot="{ Component }">
          <KeepAlive :include="keepAliveInclude" :max="12">
            <component :is="Component" :key="contentKey" />
          </KeepAlive>
        </RouterView>
      </main>
    </div>

    <DebugPanel />
  </div>
</template>
