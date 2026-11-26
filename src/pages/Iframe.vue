<script setup>
import { ref } from 'vue'

const frame = ref(null)
const message = ref('')
const sent = ref(0)

function send() {
  const win = frame.value && frame.value.contentWindow
  if (!win) return
  sent.value += 1
  win.postMessage({ type: 'tab:ping', from: 'iframe-host', times: sent.value }, '*')
}

function onMessage(e) {
  message.value = `${e.data?.from || 'iframe'} → ${e.data?.text || JSON.stringify(e.data)}`
}
</script>

<template>
  <div class="page">
    <h2 class="page-title">iframe 演示</h2>
    <p class="tip">页签里放一个 iframe，通过 postMessage 与它通信（原站同款演示）。</p>

    <div class="actions">
      <el-button type="primary" @click="send">向 iframe 发送 postMessage</el-button>
      <el-tag effect="plain">已发送 {{ sent }} 次</el-tag>
    </div>

    <iframe ref="frame" class="iframe-demo" src="./iframe-demo.html" />
    <p class="tip">收到的回复：{{ message || '（等待 iframe 回消息）' }}</p>
  </div>
</template>
