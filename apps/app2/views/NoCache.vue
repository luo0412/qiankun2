<script setup>
import { ref } from 'vue'
defineOptions({ name: 'NoCachePage' })
const v = ref('')
</script>

<template>
  <div>
    <h3>App2 不缓存页</h3>
    <p class="tip">不在 keep-alive include 里，切回来会重建。</p>
    <input v-model="v" placeholder="切走再回来会清空" style="width: 100%; padding: 6px 9px; border: 1px solid #dfe8f5; border-radius: 7px" />
  </div>
</template>
