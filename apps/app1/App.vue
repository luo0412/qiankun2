<script setup>
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const pages = [
  { path: '/about', title: '关于' },
  { path: '/user', title: '用户' },
  { path: '/user/info', title: '用户详情' },
  { path: '/form', title: '表单（保活）' },
  { path: '/list', title: '列表（不保活）' },
  { path: '/detail', title: '详情（不保活）' },
  { path: '/ranking', title: '远程排行榜' },
  { path: '/monster', title: '怪兽剧场' },
  { path: '/picker', title: '分类选择器' },
]
const cached = ['AboutPage', 'UserPage', 'UserInfoPage', 'FormPage', 'RankingPage', 'MonsterPage', 'PickerPage']
</script>

<template>
  <div class="app1">
    <div class="app1__nav">
      <button
        v-for="p in pages"
        :key="p.path"
        :class="{ 'is-on': route.path === p.path }"
        @click="router.push(p.path)"
      >
        {{ p.title }}
      </button>
    </div>
    <div class="app1__body">
      <RouterView v-slot="{ Component }">
        <KeepAlive :include="cached">
          <component :is="Component" />
        </KeepAlive>
      </RouterView>
    </div>
  </div>
</template>

<style>
.app1 {
  height: 100%;
  display: flex;
  flex-direction: column;
  font: 13px/1.6 system-ui, -apple-system, 'PingFang SC', 'Microsoft YaHei', sans-serif;
  background: #fff;
  color: #303133;
}
.app1__nav {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  padding: 8px 12px;
  border-bottom: 1px solid #e8eef7;
  background: #fbfdff;
}
.app1__nav button {
  border: 1px solid #dfe8f5;
  background: #fff;
  border-radius: 7px;
  padding: 4px 9px;
  font-size: 12px;
  color: #5c6b80;
  cursor: pointer;
}
.app1__nav button.is-on {
  border-color: #409eff;
  color: #409eff;
  background: #ecf5ff;
  font-weight: 600;
}
.app1__body {
  flex: 1;
  min-height: 0;
  overflow: auto;
  padding: 14px 16px 30px;
}
.app1 h3 {
  margin: 0 0 10px;
  font-size: 16px;
}
.app1 .tip {
  color: #7a869a;
  font-size: 12px;
}
.app1 .row {
  display: flex;
  gap: 8px;
  align-items: center;
  flex-wrap: wrap;
  margin-top: 10px;
}
.app1 button.primary {
  border: 0;
  background: #409eff;
  color: #fff;
  border-radius: 7px;
  padding: 5px 10px;
  cursor: pointer;
}
.app1 .card {
  border: 1px solid #e8eef7;
  border-radius: 9px;
  padding: 10px 12px;
  margin-bottom: 10px;
  background: #fbfdff;
}
.app1 .badge {
  background: #ecf5ff;
  color: #409eff;
  border-radius: 999px;
  padding: 1px 8px;
  font-size: 11px;
}
.app1 table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 10px;
}
.app1 th,
.app1 td {
  border: 1px solid #e8eef7;
  padding: 6px 8px;
  text-align: left;
  font-size: 12px;
}
.app1 th {
  background: #f6f9ff;
}
</style>
