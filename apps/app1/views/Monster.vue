<script setup>
import { ref } from 'vue'
defineOptions({ name: 'MonsterPage' })

const monsters = ref([
  { name: '哥尔赞', power: '古代怪兽 · 土', destroyed: 12 },
  { name: '美尔巴', power: '古代怪兽 · 空', destroyed: 9 },
  { name: '赛文加', power: '机械怪兽', destroyed: 7 },
])
const broken = ref(false)
</script>

<template>
  <div>
    <h3>怪兽摧毁文件剧场</h3>
    <p class="tip">原站通过远程组件加载剧场组件，并带「远程组件不可用」的兜底。</p>

    <div v-for="m in monsters" :key="m.name" class="card">
      <b>{{ m.name }}</b>
      <p class="tip">{{ m.power }} · 已摧毁文件 {{ m.destroyed }} 个</p>
    </div>

    <div class="row">
      <button @click="broken = true">模拟远程组件失败</button>
      <button @click="broken = false">重试</button>
      <span class="badge" :style="broken ? 'background:#fef0f0;color:#f56c6c' : ''">
        {{ broken ? '远程组件不可用：怪兽摧毁文件剧场' : '远程组件已就绪（mock）' }}
      </span>
    </div>
  </div>
</template>
