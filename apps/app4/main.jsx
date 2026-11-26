import React from 'react'
import { createRoot } from 'react-dom/client'
import './style.css'
import App from './App.jsx'

let root = null
let setPathRef = null
let notify = null

function render(props = {}) {
  const { container, path, onRoute } = props
  notify = onRoute || null
  const el = container ? container.querySelector('#app4-root') : document.querySelector('#app4-root')
  root = createRoot(el)
  root.render(<App initialPath={path || '/home'} onReady={(fn) => (setPathRef = fn)} onRoute={notify} />)
}

export async function bootstrap() {}

export async function mount(props) {
  render(props)
}

export async function unmount() {
  if (root) root.unmount()
  root = null
}

export async function update(props) {
  if (props && props.path && setPathRef) setPathRef(props.path)
}

if (!window.__POWERED_BY_QIANKUN__) render({})
