<script setup>
import { ref } from 'vue'
defineOptions({ name: 'HomePage' })
const n = ref(0)
</script>

<template>
  <div>
    <h3>App2 首页</h3>
    <p class="tip">Vue3 + Vite 微应用，和 App1 共用 qiankun 的加载方式，但构建链完全不同。</p>
    <div class="card">
      计数器：{{ n }} <button @click="n++">+1</button>
    </div>
  </div>
</template>
