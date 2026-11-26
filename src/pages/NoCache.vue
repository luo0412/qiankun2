<script setup>
import { ref } from 'vue'
import KeepAliveProbe from '../components/KeepAliveProbe.vue'

const text = ref('')
const createdAt = new Date().toLocaleTimeString()
</script>

<template>
  <section class="page">
    <h2 class="page-title">主应用临时表单（不保活）</h2>
    <p class="tip">输入内容后切到其他菜单或子应用，再回来：内容清空，页面重新创建。</p>
    <p class="tip">对比「用户（保活）」：同样操作后输入内容会保留。</p>

    <KeepAliveProbe />

    <el-input v-model="text" placeholder="切走再回来，这里的内容会清空" />
    <p class="tip">本次页面创建时间：{{ createdAt }}</p>
  </section>
</template>
