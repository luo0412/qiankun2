<script setup>
import { ref } from 'vue'
import { themeState, setDark, setGray } from '../store/theme'
import { authState, authAction } from '../store/auth'
import { tabState } from '../store/tabs'

const collapsed = ref(false)
const tab = ref('skin')

function clearEvents() {
  tabState.events.splice(0, tabState.events.length)
}
</script>

<template>
  <div class="debug" :class="{ 'is-collapsed': collapsed }">
    <button class="debug__toggle" @click="collapsed = !collapsed">
      {{ collapsed ? '⚙ 调试' : '收起' }}
    </button>

    <div v-show="!collapsed" class="debug__body">
      <div class="debug__tabs">
        <button :class="{ 'is-on': tab === 'skin' }" @click="tab = 'skin'">皮肤</button>
        <button :class="{ 'is-on': tab === 'auth' }" @click="tab = 'auth'">登录</button>
        <button :class="{ 'is-on': tab === 'setting' }" @click="tab = 'setting'">设置</button>
        <button :class="{ 'is-on': tab === 'debug' }" @click="tab = 'debug'">调试</button>
      </div>

      <div v-if="tab === 'skin'" class="debug__section">
        <div class="debug__label">皮肤</div>
        <div class="debug__row">
          <button :class="{ 'is-on': !themeState.dark }" @click="setDark(false)">浅色</button>
          <button :class="{ 'is-on': themeState.dark }" @click="setDark(true)">深色</button>
        </div>
      </div>

      <div v-if="tab === 'auth'" class="debug__section">
        <div class="debug__label">登录状态：{{ authState.status }}</div>
        <div class="debug__row">
          <button @click="authAction('refresh')">续期</button>
          <button @click="authAction('expire')">模拟过期</button>
        </div>
        <div class="debug__row">
          <button @click="authAction('401')">模拟 401</button>
          <button @click="authAction('logout')">退出</button>
        </div>
        <ul class="debug__logs">
          <li v-for="(l, i) in authState.logs" :key="i">{{ l.at }} · {{ l.text }}</li>
        </ul>
      </div>

      <div v-if="tab === 'setting'" class="debug__section">
        <label class="debug__check">
          <input type="checkbox" :checked="themeState.dark" @change="setDark($event.target.checked)" />
          深色模式
        </label>
        <label class="debug__check">
          <input type="checkbox" :checked="themeState.gray" @change="setGray($event.target.checked)" />
          灰度（色弱）
        </label>
      </div>

      <div v-if="tab === 'debug'" class="debug__section">
        <div class="debug__kv"><span>revision</span><b>{{ tabState.revision }}</b></div>
        <div class="debug__kv"><span>页签数</span><b>{{ tabState.tabs.length }}</b></div>
        <div class="debug__kv"><span>activeKey</span><code>{{ tabState.activeKey }}</code></div>
        <div class="debug__label" style="margin-top: 10px">
          事件日志
          <button class="debug__mini" @click="clearEvents">清空</button>
        </div>
        <ul class="debug__logs">
          <li v-for="(e, i) in tabState.events" :key="i">{{ e.at }} · {{ e.type }} {{ e.payload }}</li>
        </ul>
      </div>
    </div>
  </div>
</template>
