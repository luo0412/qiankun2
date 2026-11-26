import { createApp } from 'vue'
import { createRouter, createMemoryHistory } from 'vue-router'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import App from './App.vue'
import AboutPage from './views/About.vue'
import UserPage from './views/User.vue'
import UserInfoPage from './views/UserInfo.vue'
import FormPage from './views/Form.vue'
import ListPage from './views/List.vue'
import DetailPage from './views/Detail.vue'
import RankingPage from './views/Ranking.vue'
import MonsterPage from './views/Monster.vue'
import PickerPage from './views/Picker.vue'

let app = null
let router = null
let notify = null

const routes = [
  { path: '/', redirect: '/about' },
  { path: '/about', component: AboutPage, meta: { title: '关于（带 query）' } },
  { path: '/user', component: UserPage, meta: { title: '用户' } },
  { path: '/user/info', component: UserInfoPage, meta: { title: '用户详情' } },
  { path: '/form', component: FormPage, meta: { title: '表单（保活）' } },
  { path: '/list', component: ListPage, meta: { title: '列表（不保活）' } },
  { path: '/detail', component: DetailPage, meta: { title: '详情（不保活）' } },
  { path: '/ranking', component: RankingPage, meta: { title: '远程排行榜' } },
  { path: '/monster', component: MonsterPage, meta: { title: '远程怪兽剧场' } },
  { path: '/picker', component: PickerPage, meta: { title: '远程分类选择器' } },
]

function render(props = {}) {
  const { container, path, onRoute } = props
  notify = onRoute || null

  router = createRouter({ history: createMemoryHistory(), routes })
  app = createApp(App, { notify })
  app.use(router).use(ElementPlus)

  router.afterEach((to) => {
    if (notify) notify({ path: to.path, title: to.meta.title || to.path })
  })

  const target = container ? container.querySelector('#app1-root') : '#app1-root'
  app.mount(target)

  if (path && path !== '/') router.push(path)
}

export async function bootstrap() {}

export async function mount(props) {
  render(props)
}

export async function unmount() {
  if (app) app.unmount()
  app = null
  router = null
}

export async function update(props) {
  if (props && props.path && router && router.currentRoute.value.path !== props.path) {
    router.push(props.path)
  }
}

if (!window.__POWERED_BY_QIANKUN__) {
  render({})
}
