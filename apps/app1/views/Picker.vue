<script setup>
import { ref } from 'vue'
defineOptions({ name: 'PickerPage' })

const tree = [
  { name: '手机', children: ['旗舰', '中端', '入门'] },
  { name: '电脑', children: ['台式机', '笔记本'] },
  { name: '家居', children: ['灯具', '家具'] },
]
const picked = ref('旗舰')
const expanded = ref('手机')
</script>

<template>
  <div>
    <h3>远程分类选择器</h3>
    <p class="tip">原站这一页是远程组件（分类选择器），本复刻用本地 mock 复现。</p>

    <div v-for="n in tree" :key="n.name" class="card">
      <button @click="expanded = expanded === n.name ? '' : n.name">
        {{ expanded === n.name ? '−' : '+' }} {{ n.name }}
      </button>
      <div v-if="expanded === n.name" class="row">
        <button
          v-for="c in n.children"
          :key="c"
          :class="{ primary: picked === c }"
          @click="picked = c"
        >
          {{ c }}
        </button>
      </div>
    </div>
    <p class="tip">已选：{{ picked }}</p>
  </div>
</template>
