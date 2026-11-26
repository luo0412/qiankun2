import { reactive } from 'vue'

export const demoState = reactive({ dirty: false, ping: [], childTimes: 0 })

export function setDirty(v) {
  demoState.dirty = v
}

export function pushPing(payload) {
  demoState.ping.unshift({ ...payload, at: new Date().toLocaleTimeString('zh-CN', { hour12: false }) })
  if (demoState.ping.length > 10) demoState.ping.pop()
}
