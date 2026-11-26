<script setup>
import { ref } from 'vue'
defineOptions({ name: 'DetailPage' })
const note = ref('')
</script>

<template>
  <div>
    <h3>详情（不保活）</h3>
    <p class="tip">每次进入都会重新创建实例，输入内容不会保留。</p>
    <input v-model="note" placeholder="切走再回来会清空" style="width: 100%; padding: 6px 9px; border: 1px solid #dfe8f5; border-radius: 7px" />
  </div>
</template>
