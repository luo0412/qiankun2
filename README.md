# qiankun2

qiankun 2 + Vue 3 多页签微前端模板（复刻 melt-js 的 `tpl-qiankun2-vue3-cli5-main`）。

- 线上：https://luo0412.github.io/qiankun2/
- 主应用：Vue 3 + vue-router（hash）+ Element Plus + 内置 TabsManager
- 微应用：App1（Vue3 + Element Plus）、App2（Vue3 轻量）、App3（Vue2.7）、App4（React 18）
- 加载：qiankun `loadMicroApp`，每个微应用一个实例，容器在「页签插槽」与「隐藏停车场」之间移动，实例常驻 MOUNTED

## 怎么运行

```bash
npm install --legacy-peer-deps
npm run dev        # 主应用
npm run build      # 主应用 + 4 个子应用（各自 UMD 产物）
python3 -m http.server 8099 --directory dist   # 本地按 Pages 的方式跑
```

打开 `http://127.0.0.1:8099/index.html#/home`。子应用入口分别是 `dist/apps/appN/index.html`，qiankun 按 HTML entry 加载。

## 双层保活是怎么做的

1. 主应用层：`TabsManager`（`src/store/tabs.js`）维护页签数组，内容区用 `<KeepAlive :include="keepAliveInclude">` 缓存主应用页面组件；`keepAliveInclude` 由页签的 `compName` 推导，`/no-cache` 这类页面 `meta.keepAlive: false` 不进缓存。
2. 微应用层：`src/store/micro.js` 里每个 app 只 `loadMicroApp` 一次，`attachApp()` 把容器 append 到当前页签的插槽，`parkApp()` 在页签失活时把容器移到 body 下的隐藏停车场；只有当某应用的最后一个页签关闭时 `unmountApp()` 才真正卸载。
3. 页面层：每个子应用内部用 memory router + `<KeepAlive :include>`（Vue）/ `hidden` 切换（React）按页面缓存，切页签时主应用通过 `microApp.update({ path })` 把目标路由下发给子应用。

## 和原站的差异（如实说明）

- 原站外壳与页签运行时来自远程 HEL 包（`libs-vben` / `libs-qiankun2-tabs-vue3`）；本复刻把外壳与 TabsManager 内置进主应用，不依赖远程模块。
- 原站四个子应用是独立仓库、独立构建后分别发布；本仓库用多入口分别构建成 UMD，再各自提供 `index.html`，qiankun 的加载方式一致。
- App1 的「远程排行榜 / 远程怪兽剧场 / 远程分类选择器」在原站由 HEL 远程组件渲染，这里用本地 mock 复现页面形态，并保留「远程组件不可用」的兜底。
- qiankun 这里用 `sandbox: false`：proxy 沙箱在 Vue2 子应用上会让挂载卡死（mountPromise 不 settle），关掉后四个子应用都能正常挂载。代价是没有 JS 沙箱隔离，靠的是各子应用不污染全局。
- 主应用页签组件是自研的轻量版，未覆盖原站全部 TabsManager API（如弹窗预览页签、插件 hooks）。

## 目录

```
src/                主应用（App.vue / router.js / store / pages / components）
apps/app1..app4/    四个子应用，各自 main.js + public/index.html
vite.appN.config.js 子应用 UMD 构建配置
```
