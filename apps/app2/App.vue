<script setup>
import { useRoute, useRouter } from 'vue-router'
const route = useRoute()
const router = useRouter()
const pages = [
  { path: '/home', title: '首页' },
  { path: '/about', title: '关于' },
  { path: '/no-cache', title: '不缓存页' },
]
const cached = ['HomePage', 'AboutPage']
</script>

<template>
  <div class="app2">
    <div class="app2__nav">
      <button v-for="p in pages" :key="p.path" :class="{ 'is-on': route.path === p.path }" @click="router.push(p.path)">
        {{ p.title }}
      </button>
    </div>
    <div class="app2__body">
      <RouterView v-slot="{ Component }">
        <KeepAlive :include="cached">
          <component :is="Component" />
        </KeepAlive>
      </RouterView>
    </div>
  </div>
</template>

<style>
.app2 {
  height: 100%;
  display: flex;
  flex-direction: column;
  font: 13px/1.6 system-ui, -apple-system, 'PingFang SC', 'Microsoft YaHei', sans-serif;
  background: #fff;
  color: #26313f;
}
.app2__nav {
  display: flex;
  gap: 6px;
  padding: 8px 12px;
  border-bottom: 1px solid #e8eef7;
  background: #fbfdff;
}
.app2__nav button {
  border: 1px solid #dfe8f5;
  background: #fff;
  border-radius: 7px;
  padding: 4px 9px;
  font-size: 12px;
  color: #5c6b80;
  cursor: pointer;
}
.app2__nav button.is-on {
  border-color: #7c3aed;
  color: #7c3aed;
  background: #f5f2ff;
  font-weight: 600;
}
.app2__body {
  flex: 1;
  min-height: 0;
  overflow: auto;
  padding: 14px 16px 30px;
}
.app2 h3 {
  margin: 0 0 10px;
  font-size: 16px;
  color: #5b21b6;
}
.app2 .tip {
  color: #7a869a;
  font-size: 12px;
}
.app2 .card {
  border: 1px solid #e8eef7;
  border-radius: 9px;
  padding: 10px 12px;
  margin: 10px 0;
  background: #fbf9ff;
}
</style>
