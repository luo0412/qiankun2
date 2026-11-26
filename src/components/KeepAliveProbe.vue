<script setup>
import { ref } from 'vue'
const value = ref('')
</script>

<template>
  <div class="keepalive-probe">
    <div class="keepalive-probe__title">保活验证</div>
    <el-input v-model="value" clearable placeholder="在这里输入内容，切到别的页签再回来，看看是否还在" />
    <div class="keepalive-probe__value"> 当前值：<code>{{ value || '（空）' }}</code></div>
  </div>
</template>
