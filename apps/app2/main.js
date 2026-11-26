import { createApp } from 'vue'
import { createRouter, createMemoryHistory } from 'vue-router'
import App from './App.vue'
import HomePage from './views/Home.vue'
import AboutPage from './views/About.vue'
import NoCachePage from './views/NoCache.vue'

let app = null
let router = null

function render(props = {}) {
  const { container, path, onRoute } = props
  router = createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', redirect: '/home' },
      { path: '/home', component: HomePage, meta: { title: '首页' } },
      { path: '/about', component: AboutPage, meta: { title: '关于（带 query）' } },
      { path: '/no-cache', component: NoCachePage, meta: { title: '不缓存页' } },
    ],
  })
  app = createApp(App)
  app.use(router)
  router.afterEach((to) => onRoute && onRoute({ path: to.path, title: to.meta.title || to.path }))
  const target = container ? container.querySelector('#app2-root') : '#app2-root'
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

if (!window.__POWERED_BY_QIANKUN__) render({})
