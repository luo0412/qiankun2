<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
defineOptions({ name: 'UserPage' })

const router = useRouter()
const text = ref('')
const rows = [
  { date: '2026-11-26', name: '王小虎', address: '上海市普陀区金沙江路 1518 弄' },
  { date: '2026-11-25', name: '王小虎', address: '上海市普陀区金沙江路 1517 弄' },
]
</script>

<template>
  <div>
    <h3>用户</h3>
    <p class="tip">这个输入框输入内容后切到 App1 的其它页，再回来会保留（页面级保活）。</p>
    <input v-model="text" placeholder="输入内容后切换页面，再回来看看" style="width: 100%; padding: 6px 9px; border: 1px solid #dfe8f5; border-radius: 7px" />

    <table>
      <thead>
        <tr><th>日期</th><th>姓名</th><th>地址</th></tr>
      </thead>
      <tbody>
        <tr v-for="r in rows" :key="r.date"><td>{{ r.date }}</td><td>{{ r.name }}</td><td>{{ r.address }}</td></tr>
      </tbody>
    </table>

    <div class="row">
      <button @click="router.push('/user/detail')">打开用户详情页（不保活）</button>
      <button @click="router.push('/about')">返回关于</button>
    </div>
  </div>
</template>
