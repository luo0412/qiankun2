<script setup>
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
defineOptions({ name: 'AboutPage' })

const route = useRoute()
const router = useRouter()
const count = ref(0)
const query = computed(() => (Object.keys(route.query).length ? JSON.stringify(route.query) : '—'))
</script>

<template>
  <div>
    <h3>关于（带 query）</h3>
    <p class="tip">App1 · Vue3 CLI5 微应用。页内状态由子应用自己的 keep-alive 缓存，主应用只负责容器搬运。</p>

    <div class="card">
      <div><span class="badge">fullPath</span> {{ route.fullPath }}</div>
      <div><span class="badge">query</span> {{ query }}</div>
      <div><span class="badge">缓存</span> 本页在 keep-alive include 里，切页回来 count 不丢</div>
    </div>

    <div class="row">
      <span class="badge">count = {{ count }}</span>
      <button class="primary" @click="count++">+1</button>
      <button @click="router.push('/user/info')">跳转3级页面</button>
      <button @click="router.push('/user')">返回 User</button>
    </div>
  </div>
</template>
