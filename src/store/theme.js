import { reactive } from 'vue'

export const themeState = reactive({ dark: false, gray: false })

export function setDark(v) {
  themeState.dark = v
  document.documentElement.classList.toggle('dark', v)
}

export function setGray(v) {
  themeState.gray = v
  document.documentElement.classList.toggle('gray', v)
}
