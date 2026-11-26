<script setup>
import { computed, ref } from 'vue'
import KeepAliveProbe from '../components/KeepAliveProbe.vue'
import { tabState, findTab } from '../store/tabs'
import { demoState, pushPing } from '../store/demo'

const times = ref(0)
const sourceKey = computed(() => (findTab(tabState.activeKey) || {}).sourceKey || null)
const sourceTitle = computed(() => {
  const s = sourceKey.value ? findTab(sourceKey.value) : null
  return s ? `${s.title}（${s.appName || '主应用'}）` : '无'
})

function send() {
  times.value += 1
  pushPing({ from: 'child', text: 'demo:ping', times: times.value })
  if (sourceKey.value) {
    tabState.events.unshift({ type: 'emit demo:ping → ' + sourceKey.value, payload: '', at: new Date().toLocaleTimeString() })
  }
}
</script>

<template>
  <div class="page">
    <h2 class="page-title">事件子页</h2>

    <KeepAliveProbe />

    <p class="tip">
      本页由「API 演示」页签打开，所以它的来源页签指向 API 演示页签。点击下面的按钮，会把事件发给来源页签。
    </p>

    <el-descriptions :column="2" border size="small">
      <el-descriptions-item label="tabId">{{ tabState.activeKey }}</el-descriptions-item>
      <el-descriptions-item label="来源页签">{{ sourceTitle }}</el-descriptions-item>
    </el-descriptions>

    <div class="actions">
      <el-button type="primary" @click="send">向来源页发送 demo:ping</el-button>
      <el-tag v-if="times" type="success" effect="plain">已发送 {{ times }} 次</el-tag>
    </div>

    <ul class="event-log">
      <li v-for="(p, i) in demoState.ping.slice(0, 5)" :key="i">{{ p.at }} · {{ p.from }} · {{ p.text }}</li>
    </ul>
  </div>
</template>
