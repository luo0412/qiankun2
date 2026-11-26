// 主应用菜单 + 微应用注册表（对应原站 TabsManager 的菜单/微应用两层结构）

export const MAIN_MENUS = [
  { path: '/home', title: '首页' },
  { path: '/about?id=1', title: '关于（带 query）' },
  { path: '/user', title: '用户' },
  { path: '/no-cache', title: '临时表单' },
  { path: '/guards', title: '守卫演示' },
  { path: '/state', title: '状态演示' },
  { path: '/api', title: 'API 演示' },
  { path: '/iframe', title: 'iframe 演示' },
]

// page 是子应用内部路由，path 是菜单实际 push 的地址
export const APPS = [
  {
    name: 'app1',
    title: 'App1 · Vue3 CLI5',
    badge: 'A1',
    pages: [
      { page: 'about', title: '关于（带 query）' },
      { page: 'user', title: '用户' },
      { page: 'user/info', title: '用户详情' },
      { page: 'form', title: '表单（保活）' },
      { page: 'list', title: '列表（不保活）' },
      { page: 'detail', title: '详情（不保活）' },
      { page: 'ranking', title: '远程排行榜' },
      { page: 'monster', title: '远程怪兽剧场' },
      { page: 'picker', title: '远程分类选择器' },
    ],
  },
  {
    name: 'app2',
    title: 'App2 · Vue3 Vite',
    badge: 'A2',
    pages: [
      { page: 'home', title: '首页' },
      { page: 'about', title: '关于（带 query）', query: '?id=123&name=demo' },
      { page: 'no-cache', title: '不缓存页' },
    ],
  },
  {
    name: 'app3',
    title: 'App3 · Vue2 CLI4',
    badge: 'A3',
    pages: [
      { page: 'home', title: '首页' },
      { page: 'form', title: '表单（保活）' },
      { page: 'ranking', title: '远程排行榜' },
    ],
  },
  {
    name: 'app4',
    title: 'App4 · React Vite',
    badge: 'A4',
    pages: [
      { page: 'home', title: '首页' },
      { page: 'detail', title: '详情（不缓存）' },
    ],
  },
]

export function appUrl(name) {
  const path = window.location.pathname.replace(/\/[^/]*$/, '/')
  return `${window.location.origin}${path}apps/${name}/index.html`
}

export function microPath(app, page) {
  return `/micro/${app}/${page}`
}

export function menuOfMicro(appName) {
  return APPS.find((a) => a.name === appName) || null
}

// 解析 /micro/:app/:page(.*)
export function resolveMicro(path) {
  const m = /^\/micro\/([^/]+)\/(.*)$/.exec(path)
  if (!m) return null
  const app = menuOfMicro(m[1])
  if (!app) return null
  const page = m[2] || app.pages[0].page
  const pageMeta = app.pages.find((p) => p.page === page) || { page, title: page }
  return { app, page, pageMeta }
}

export function buildGroups() {
  const main = {
    key: 'main',
    label: '主应用',
    items: MAIN_MENUS.map((m) => ({ ...m, key: m.path })),
  }
  const micro = {
    key: 'micro',
    label: '微应用',
    items: APPS.map((app) => ({
      key: `group-${app.name}`,
      name: app.name,
      title: app.title,
      badge: app.badge,
      children: app.pages.map((p) => ({
        key: microPath(app.name, p.page),
        title: p.title,
        path: microPath(app.name, p.page) + (p.query || ''),
      })),
    })),
  }
  return [main, micro]
}
