<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import KeepAliveProbe from '../components/KeepAliveProbe.vue'
import { tabState, closeTab } from '../store/tabs'

const router = useRouter()
const rows = ref([
  { date: '2026-11-26', name: '王小虎', address: '上海市普陀区金沙江路 1518 弄' },
  { date: '2026-11-25', name: '王小虎', address: '上海市普陀区金沙江路 1517 弄' },
  { date: '2026-11-24', name: '王小虎', address: '上海市普陀区金沙江路 1516 弄' },
])
const tabId = () => tabState.activeKey
</script>

<template>
  <div class="page">
    <h2 class="page-title">用户</h2>

    <KeepAliveProbe />

    <el-descriptions :column="1" border size="small" class="desc">
      <el-descriptions-item label="当前 tabId">{{ tabId() }}</el-descriptions-item>
    </el-descriptions>

    <el-table :data="rows" size="small" border style="margin-top: 14px">
      <el-table-column prop="date" label="日期" width="140" />
      <el-table-column prop="name" label="姓名" width="120" />
      <el-table-column prop="address" label="地址" />
    </el-table>

    <div class="actions">
      <el-button @click="closeTab(router, '/about')">点击我关闭首页关于标签页</el-button>
      <el-button type="primary" @click="closeTab(router)">点击我关闭当前活跃的 tab 标签页</el-button>
    </div>
  </div>
</template>
