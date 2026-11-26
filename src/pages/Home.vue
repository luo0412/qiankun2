<script setup>
import { useRouter } from 'vue-router'
import { useRoute } from 'vue-router'
import KeepAliveProbe from '../components/KeepAliveProbe.vue'
import { openTab } from '../store/tabs'

const router = useRouter()
const route = useRoute()

const cards = [
  { title: '页签生命周期', desc: '打开 / 复用 / 单例 / 多开 / 置顶 / 锁定 / 排序，全部由主应用的 TabsManager 维护。' },
  { title: '双层保活', desc: 'Tabs 缓存页签组件，qiankun 保持微应用实例，微应用内部再用 keep-alive 缓存页面。' },
  { title: '守卫与通信', desc: '全局 / 页面级守卫、父子页签事件、iframe postMessage 都能在演示里看到。' },
]

function openApp1() {
  openTab(router, '/micro/app1/about')
}
function openApp2() {
  openTab(router, '/micro/app2/about?id=123&name=demo')
}
function openApi() {
  openTab(router, '/api')
}
function openIframe() {
  openTab(router, '/iframe')
}
function openGuards() {
  openTab(router, '/guards')
}
</script>

<template>
  <div class="page">
    <h2 class="page-title">Melt Tabs × qiankun 多页签保活</h2>

    <KeepAliveProbe />

    <el-alert
      type="success"
      :closable="false"
      show-icon
      title="页签由主应用 TabsManager 管理；微应用由 qiankun 的 loadMicroApp 挂载。微应用容器会随激活页签在「页签插槽」和「隐藏停车场」之间移动，实例始终不销毁。"
    />

    <el-row :gutter="14" class="cards">
      <el-col v-for="c in cards" :key="c.title" :xs="24" :sm="12" :md="8">
        <el-card shadow="never" class="card">
          <template #header><span class="card-title">{{ c.title }}</span></template>
          <p class="card-desc">{{ c.desc }}</p>
        </el-card>
      </el-col>
    </el-row>

    <h3 class="section-title">快速体验</h3>
    <el-space wrap>
      <el-button type="primary" @click="openApp1">打开微应用 App1</el-button>
      <el-button @click="openApp2">再开一个 App2 页签（不同 query）</el-button>
      <el-button @click="openApi">打开 API 演示</el-button>
      <el-button @click="openIframe">打开 iframe 页签</el-button>
      <el-button @click="openGuards">打开页面守卫演示</el-button>
    </el-space>

    <h3 class="section-title">它是怎么保活的</h3>
    <ol class="points">
      <li>外壳（侧栏菜单 / 头部 / 页签 / 内容区）由主应用自己维护，内容区只渲染当前激活页签；失活的页签组件被 keep-alive 缓存，页内状态（滚动、表单）不会丢。</li>
      <li>每个微应用只有一个 qiankun 实例。页签激活时把它的容器 append 到该页签的插槽里，页签失活时把容器停放到 <code>document.body</code> 下的隐藏容器，微应用保持 <code>MOUNTED</code>。</li>
      <li>同一个微应用的多个页签共用同一个实例：切页签时通过 qiankun 的 <code>update()</code> 把路由下发给微应用，由微应用自己的 memory router + keep-alive 保留页面状态。</li>
      <li>只有当某个微应用的最后一个页签被关闭时，才会真正 <code>unmount()</code> 并移除容器。</li>
    </ol>

    <h3 class="section-title">和原模板的差异</h3>
    <ul class="points">
      <li>原站外壳与页签运行时来自远程 HEL 包（libs-vben / libs-qiankun2-tabs-vue3），本复刻把外壳与 TabsManager 内置到主应用，不依赖远程模块。</li>
      <li>原站的 4 个子应用是独立仓库、独立构建后分别发布；本复刻在同一个仓库里用多入口分别构建成 UMD，再各自挂 index.html，qiankun 加载方式一致。</li>
      <li>原站 app1 的远程组件页（排行榜 / 怪兽剧场 / 分类选择器）通过 HEL 远程包渲染；本复刻用本地 mock 组件复现同样的页面形态，并保留「远程组件不可用」的兜底提示。</li>
    </ul>
  </div>
</template>
