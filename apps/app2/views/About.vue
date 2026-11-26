<script setup>
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
defineOptions({ name: 'AboutPage' })
const route = useRoute()
const note = ref('')
const query = computed(() => JSON.stringify(route.query))
</script>

<template>
  <div>
    <h3>App2 关于（带 query）</h3>
    <p class="tip">query：{{ query }}</p>
    <input v-model="note" placeholder="这个输入框在切页后保留" style="width: 100%; padding: 6px 9px; border: 1px solid #dfe8f5; border-radius: 7px" />
  </div>
</template>
