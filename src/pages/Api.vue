<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  tabState,
  openTab,
  closeTab,
  closeOthers,
  closeAll,
  refreshTab,
  pinTab,
  lockTab,
  moveTab,
  renameTab,
  logEvent,
} from '../store/tabs'
import { demoState, pushPing } from '../store/demo'

const router = useRouter()
const route = useRoute()
const message = ref('')

function toast(text) {
  message.value = text
  setTimeout(() => {
    if (message.value === text) message.value = ''
  }, 2200)
}

function run(label, fn) {
  fn()
  logEvent(label, tabState.activeKey)
  toast(label)
}

const actions = [
  { label: 'openTab 单例', run: () => openTab(router, '/about', { singleton: true }) },
  { label: 'openTab 多开', run: () => openTab(router, '/micro/app2/about?id=999&name=extra') },
  { label: 'openTab 置顶', run: () => openTab(router, '/micro/app2/home') },
  { label: 'openTab 不缓存', run: () => openTab(router, '/no-cache') },
  { label: 'openTab 不可关闭', run: () => openTab(router, '/user') },
  { label: '打开事件子页', run: () => openTab(router, '/child') },
  { label: '打开 iframe 页签', run: () => openTab(router, '/iframe') },
  { label: '打开微应用页签', run: () => openTab(router, '/micro/app1/about') },
  { label: 'closeTab 选中', run: () => closeTab(router, '/about') },
  { label: 'closeTab 当前', run: () => closeTab(router) },
  { label: 'refreshTab 当前', run: () => refreshTab(router) },
  { label: '刷新选中', run: () => refreshTab(router, '/state') },
  { label: '当前置顶', run: () => pinTab() },
  { label: '当前锁定', run: () => lockTab() },
  { label: 'moveTab 左移', run: () => moveTab(tabState.activeKey, -1) },
  { label: 'moveTab 右移', run: () => moveTab(tabState.activeKey, 1) },
  { label: 'updateTabOptions 重命名', run: () => renameTab(tabState.activeKey, '重命名页签') },
  { label: '关闭其他', run: () => closeOthers(router) },
  { label: '关闭全部', run: () => closeAll(router) },
]
</script>

<template>
  <div class="page">
    <h2 class="page-title">TabsManager API 演示</h2>

    <el-alert
      type="info"
      :closable="false"
      title="「当前激活页签」：{{ tabState.activeKey }} · 页签数：{{ tabState.tabs.length }}"
    />

    <div class="actions wrap">
      <el-button v-for="a in actions" :key="a.label" @click="run(a.label, a.run)">{{ a.label }}</el-button>
    </div>

    <div class="actions wrap">
      <el-button
        :type="tabState.globalBeforeClose ? 'danger' : 'default'"
        @click="tabState.globalBeforeClose = !tabState.globalBeforeClose"
      >
        全局 beforeClose 拦截关闭（{{ tabState.globalBeforeClose ? '开' : '关' }}）
      </el-button>
      <el-button
        :type="tabState.globalBeforeLeave ? 'danger' : 'default'"
        @click="tabState.globalBeforeLeave = !tabState.globalBeforeLeave"
      >
        切换前全局 beforeLeave 确认（{{ tabState.globalBeforeLeave ? '开' : '关' }}）
      </el-button>
      <el-button @click="pushPing({ from: 'api' }); toast('已广播 demo:ping')">页面事件: demo:ping</el-button>
    </div>

    <el-alert v-if="message" type="success" :closable="false" :title="`已执行：${message}`" />

    <h3 class="section-title">事件日志</h3>
    <ul class="event-log">
      <li v-for="(e, i) in tabState.events.slice(0, 8)" :key="i">{{ e.at }} · {{ e.type }} · {{ e.payload }}</li>
      <li v-if="!tabState.events.length" class="muted">暂无事件</li>
    </ul>

    <el-alert
      class="hint"
      type="info"
      :closable="false"
      title="微应用页签只有一个共享容器，不能弹窗预览；其余操作对主应用页签同样生效。"
    />
  </div>
</template>
