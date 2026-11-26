import Vue from 'vue2/dist/vue.esm.js'

Vue.config.productionTip = false

const pages = {
  '/home': 'App3Home',
  '/form': 'App3Form',
  '/ranking': 'App3Ranking',
}

Vue.component('App3Home', {
  name: 'App3Home',
  template: `
    <div>
      <h3>我是子应用的首页</h3>
      <p class="tip">App3 · Vue2.7 微应用，由 qiankun 以 UMD 方式加载。</p>
      <div class="card">这个输入框在切页后保留：<input v-model="note" placeholder="输入点什么" /></div>
    </div>`,
  data: () => ({ note: '' }),
})

Vue.component('App3Form', {
  name: 'App3Form',
  template: `
    <div>
      <h3>子-表单(保活)</h3>
      <p class="tip">Vue2 里用 keep-alive + 组件名做页面级缓存。</p>
      <div class="card">
        <div class="row"><label>活动名称</label><input v-model="form.name" /></div>
        <div class="row"><label>活动区域</label>
          <select v-model="form.area">
            <option value="">请选择活动区域</option>
            <option>区域一</option>
            <option>区域二</option>
          </select>
        </div>
        <div class="row"><label>活动时间</label><input type="date" v-model="form.date" /></div>
      </div>
      <p class="tip">当前值：{{ form }}</p>
    </div>`,
  data: () => ({ form: { name: '', area: '', date: '' } }),
})

Vue.component('App3Ranking', {
  name: 'App3Ranking',
  template: `
    <div>
      <h3>从夯到拉排行榜</h3>
      <p class="tip">远端地址：mock · 原站是远程组件（HEL）。</p>
      <div v-for="r in rows" :key="r.name" class="card">
        <span class="badge">{{ r.score }}</span> {{ r.name }}
      </div>
      <button @click="failed = !failed">模拟远程组件失败 → {{ failed ? '不可用' : '正常' }}</button>
    </div>`,
  data: () => ({
    failed: false,
    rows: [
      { name: 'Vue 2.7', score: 92 },
      { name: 'Webpack 4', score: 78 },
      { name: 'Element UI', score: 88 },
    ],
  }),
})

let vm = null

function normalize(path) {
  if (!path) return '/home'
  const clean = path.split('?')[0]
  if (clean.startsWith('/app3')) {
    const trimmed = clean.replace('/app3', '')
    return pages[trimmed] ? trimmed : '/home'
  }
  return pages[clean] ? clean : '/home'
}

function render(props = {}) {
  const { container, path, onRoute } = props

  vm = new Vue({
    data: { current: normalize(path), notify: onRoute || null },
    computed: {
      comp() {
        return pages[this.current]
      },
    },
    watch: {
      current(v) {
        if (this.notify) this.notify({ path: v, title: this.$options.titles[v] || v })
      },
    },
    methods: {
      go(p) {
        this.current = p
      },
    },
    template: `
      <div class="app3">
        <div class="app3__nav">
          <button :class="{ 'is-on': current === '/home' }" @click="go('/home')">首页</button>
          <button :class="{ 'is-on': current === '/form' }" @click="go('/form')">表单(保活)</button>
          <button :class="{ 'is-on': current === '/ranking' }" @click="go('/ranking')">远程排行榜</button>
        </div>
        <div class="app3__body">
          <keep-alive :include="['App3Home', 'App3Form', 'App3Ranking']">
            <component :is="comp" :key="current" />
          </keep-alive>
        </div>
      </div>`,
  })
  vm.$options.titles = { '/home': '首页', '/form': '表单（保活）', '/ranking': '远程排行榜' }

  const target = container ? container.querySelector('#app3-root') : '#app3-root'
  vm.$mount(target)
}

export async function bootstrap() {}

export async function mount(props) {
  render(props)
}

export async function unmount() {
  if (vm) vm.$destroy()
  vm = null
}

export async function update(props) {
  if (props && props.path && vm) {
    const target = normalize(props.path)
    if (vm.current !== target) vm.current = target
  }
}

if (!window.__POWERED_BY_QIANKUN__) render({})
