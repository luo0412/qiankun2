<script setup>
import { ref } from 'vue'
defineOptions({ name: 'RankingPage' })

const rows = ref([
  { rank: 1, name: 'Vite 6 + Rolldown', score: 98 },
  { rank: 2, name: 'qiankun 2.10', score: 95 },
  { rank: 3, name: 'Vue 3.5 响应式', score: 93 },
  { rank: 4, name: 'Element Plus', score: 90 },
  { rank: 5, name: 'Webpack 5', score: 86 },
])
</script>

<template>
  <div>
    <h3>从夯到拉排行榜</h3>
    <p class="tip">原站这一页通过 HEL 远程组件渲染；本复刻用本地 mock 数据复现同样的页面形态。</p>
    <div v-for="r in rows" :key="r.rank" class="card row">
      <span class="badge">{{ r.rank }}</span>
      <b>{{ r.name }}</b>
      <span style="margin-left: auto">热度 {{ r.score }}</span>
    </div>
  </div>
</template>
