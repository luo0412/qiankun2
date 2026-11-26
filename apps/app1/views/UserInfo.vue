<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
defineOptions({ name: 'UserInfoPage' })

const router = useRouter()
const note = ref('')
</script>

<template>
  <div>
    <h3>用户详情</h3>
    <p class="tip">App1 userInfo 第三级子页面。三级路由同样被 keep-alive 覆盖。</p>

    <div class="card">
      <div><span class="badge">path</span> /app1/user/info</div>
      <div><span class="badge">层级</span> User → 用户详情（三级页面）</div>
    </div>

    <input v-model="note" placeholder="三级页面的输入也会保留" style="width: 100%; padding: 6px 9px; border: 1px solid #dfe8f5; border-radius: 7px" />

    <div class="row">
      <button @click="router.push('/user')">返回 User</button>
      <button @click="router.push('/about')">返回关于</button>
    </div>
  </div>
</template>
