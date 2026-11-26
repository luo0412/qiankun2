<script setup>
import { ref } from 'vue'
defineOptions({ name: 'ListPage' })

const keyword = ref('')
const rows = Array.from({ length: 8 }, (_, i) => ({ id: i + 1, name: '列表项 ' + (i + 1), status: i % 2 ? '进行中' : '已完成' }))
</script>

<template>
  <div>
    <h3>列表（不保活）</h3>
    <p class="tip">本页不在 keep-alive include 里：每次切回来都会重新创建，搜索关键字会清空。</p>
    <input v-model="keyword" placeholder="搜索列表项" style="width: 260px; padding: 6px 9px; border: 1px solid #dfe8f5; border-radius: 7px" />
    <table>
      <thead><tr><th>ID</th><th>名称</th><th>状态</th></tr></thead>
      <tbody><tr v-for="r in rows" :key="r.id"><td>{{ r.id }}</td><td>{{ r.name }}</td><td>{{ r.status }}</td></tr></tbody>
    </table>
  </div>
</template>
