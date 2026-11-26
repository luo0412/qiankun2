<script setup>
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import KeepAliveProbe from '../components/KeepAliveProbe.vue'
import { tabState, openTab } from '../store/tabs'

const route = useRoute()
const router = useRouter()
const count = ref(0)

const tabId = computed(() => tabState.activeKey)
const queryText = computed(() => (Object.keys(route.query).length ? JSON.stringify(route.query) : '—'))

function openApp2() {
  openTab(router, '/micro/app2/home')
}
</script>

<template>
  <div class="page">
    <h2 class="page-title">关于</h2>

    <KeepAliveProbe />

    <el-descriptions :column="1" border size="small" class="desc">
      <el-descriptions-item label="当前 tabId">{{ tabId || '（不在容器内）' }}</el-descriptions-item>
      <el-descriptions-item label="viewUrl">/about</el-descriptions-item>
      <el-descriptions-item label="fullPath">{{ route.fullPath || '—' }}</el-descriptions-item>
      <el-descriptions-item label="query">{{ queryText }}</el-descriptions-item>
    </el-descriptions>

    <el-divider />

    <p class="tip">
      计数器在「切换到其它页签再回来」之后是否保留，可以直观验证页签的 keep-alive 缓存。（切到「临时表单」这类不缓存页面则不会保留。）
    </p>

    <div class="counter">
      <el-tag size="large" type="success">count = {{ count }}</el-tag>
      <el-button type="primary" @click="count++">+1</el-button>
      <el-button @click="openApp2">跨应用打开 App2 首页</el-button>
    </div>
  </div>
</template>
