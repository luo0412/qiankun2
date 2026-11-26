import { reactive } from 'vue'

export const authState = reactive({ status: 'valid', logs: [] })

function log(text) {
  authState.logs.unshift({ text, at: new Date().toLocaleTimeString('zh-CN', { hour12: false }) })
  if (authState.logs.length > 12) authState.logs.pop()
}

export function authAction(action) {
  if (action === 'refresh') {
    authState.status = 'valid'
    log('token 已续期（模拟）')
  } else if (action === 'expire') {
    authState.status = 'expired'
    log('token 已过期（模拟）')
  } else if (action === '401') {
    authState.status = '401'
    log('接口返回 401（模拟）')
  } else if (action === 'logout') {
    authState.status = 'anonymous'
    log('已退出登录（模拟）')
  }
}
