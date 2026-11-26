import { createRouter, createWebHashHistory } from 'vue-router'
import HomePage from './pages/Home.vue'
import AboutPage from './pages/About.vue'
import UserPage from './pages/User.vue'
import NoCachePage from './pages/NoCache.vue'
import GuardsPage from './pages/Guards.vue'
import StatePage from './pages/State.vue'
import ApiPage from './pages/Api.vue'
import IframePage from './pages/Iframe.vue'
import ChildPage from './pages/Child.vue'
import MicroView from './pages/MicroView.vue'
import { demoState } from './store/demo'

export const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', redirect: '/home' },
    { path: '/home', name: 'Home', component: HomePage, meta: { title: '首页', keepAlive: true } },
    { path: '/about', name: 'About', component: AboutPage, meta: { title: '关于（带 query）', keepAlive: true } },
    { path: '/user', name: 'User', component: UserPage, meta: { title: '用户', keepAlive: true } },
    { path: '/no-cache', name: 'NoCache', component: NoCachePage, meta: { title: '临时表单', keepAlive: false } },
    { path: '/guards', name: 'Guards', component: GuardsPage, meta: { title: '守卫演示', keepAlive: true } },
    { path: '/state', name: 'State', component: StatePage, meta: { title: '状态演示', keepAlive: true } },
    { path: '/api', name: 'Api', component: ApiPage, meta: { title: 'API 演示', keepAlive: true } },
    { path: '/iframe', name: 'Iframe', component: IframePage, meta: { title: 'iframe 演示', keepAlive: true } },
    { path: '/child', name: 'Child', component: ChildPage, meta: { title: '事件子页', keepAlive: true } },
    { path: '/micro/:app/:page(.*)', name: 'MicroApp', component: MicroView, meta: { title: '微应用', keepAlive: false } },
  ],
})

// 页面级守卫：守卫演示页表单未保存时，离开前弹确认
router.beforeEach((to, from) => {
  if (from.name === 'Guards' && demoState.dirty && to.fullPath !== from.fullPath) {
    const ok = window.confirm('表单还没保存，确定离开吗？')
    if (!ok) return false
    demoState.dirty = false
  }
  return true
})
