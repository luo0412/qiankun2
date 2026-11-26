import React, { useEffect, useRef, useState } from 'react'

function Home({ note, setNote }) {
  return (
    <div>
      <h3>App4 首页</h3>
      <p className="tip">React 18 + Vite 微应用：qiankun 里同样以 UMD + 生命周期接入。</p>
      <div className="card">
        <div>页面常驻，输入框内容在切页后保留</div>
        <input value={note} onChange={(e) => setNote(e.target.value)} placeholder="输入点什么" />
      </div>
    </div>
  )
}

function Detail() {
  const [v, setV] = useState('')
  return (
    <div>
      <h3>详情（不缓存）</h3>
      <p className="tip">这个页面每次进入都会重新渲染，输入内容不保留。</p>
      <div className="card">
        <input value={v} onChange={(e) => setV(e.target.value)} placeholder="切走再回来会清空" />
      </div>
    </div>
  )
}

export default function App({ initialPath, onReady, onRoute }) {
  const [path, setPath] = useState(initialPath && initialPath.startsWith('/') ? initialPath : '/home')
  const [note, setNote] = useState('')
  const notify = useRef(onRoute)

  useEffect(() => {
    onReady && onReady((p) => setPath(p))
  }, [onReady])

  useEffect(() => {
    notify.current && notify.current({ path, title: path === '/' || path === '/home' ? '首页' : '详情（不缓存）' })
  }, [path])

  const pages = [
    { p: '/home', t: '首页' },
    { p: '/detail', t: '详情（不缓存）' },
  ]

  return (
    <div className="app4">
      <div className="app4__nav">
        {pages.map((x) => (
          <button key={x.p} className={path === x.p ? 'is-on' : ''} onClick={() => setPath(x.p)}>
            {x.t}
          </button>
        ))}
      </div>
      <div className="app4__body">
        {path === '/detail' ? <Detail /> : <Home note={note} setNote={setNote} />}
      </div>
    </div>
  )
}
