<script setup>
import { onActivated, onDeactivated, ref } from 'vue'
import { useRoute } from 'vue-router'
import KeepAliveProbe from '../components/KeepAliveProbe.vue'
import { tabState } from '../store/tabs'

const route = useRoute()
const count = ref(0)
const activatedTimes = ref(1)
const leaveTimes = ref(0)
const createdAt = new Date().toLocaleTimeString('zh-CN', { hour12: false })

onActivated(() => {
  activatedTimes.value += 1
})
onDeactivated(() => {
  leaveTimes.value += 1
})
</script>

<template>
  <div class="page">
    <h2 class="page-title">页签状态演示</h2>

    <KeepAliveProbe />

    <p class="tip">
      这个页面用来验证 keep-alive：切换到别的页签再回来，下面的计数器 / 创建时间都会保留。如果从「API 演示」用「不缓存」方式打开的实例，则每次切回都会重新创建。
    </p>

    <el-descriptions :column="2" border size="small">
      <el-descriptions-item label="tabId">{{ tabState.activeKey }}</el-descriptions-item>
      <el-descriptions-item label="路由">{{ route.fullPath }}</el-descriptions-item>
      <el-descriptions-item label="实例创建时间">{{ createdAt }}</el-descriptions-item>
      <el-descriptions-item label="keep-alive 激活次数">{{ activatedTimes }}</el-descriptions-item>
      <el-descriptions-item label="leave 次数">{{ leaveTimes }}</el-descriptions-item>
    </el-descriptions>

    <div class="counter">
      <el-tag size="large" type="success">count = {{ count }}</el-tag>
      <el-button type="primary" @click="count++">+1</el-button>
      <el-button @click="count = 0">归零</el-button>
    </div>

    <el-alert
      class="hint"
      type="info"
      :closable="false"
      title="同一个 viewUrl 可以通过不同的 viewProps 打开多个页签；viewProps 相同则复用已有页签。"
    />
  </div>
</template>
