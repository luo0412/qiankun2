<script setup>
import { useRouter } from 'vue-router'
import { tabState, closeTab, closeOthers, closeAll, pinTab, lockTab, goBack } from '../store/tabs'

const router = useRouter()

function activate(tab) {
  router.push(tab.key)
}

function onClose(e, tab) {
  e.stopPropagation()
  closeTab(router, tab.key)
}
</script>

<template>
  <div class="tabbar">
    <button class="tabbar__back" title="回到上一个页签" @click="goBack(router)">←</button>

    <div class="tabbar__list">
      <div
        v-for="tab in tabState.tabs"
        :key="tab.key"
        class="tab"
        :class="{ 'is-active': tabState.activeKey === tab.key, 'is-micro': tab.type === 'micro' }"
        @click="activate(tab)"
        @auxclick.prevent="e => e.button === 1 && onClose(e, tab)"
      >
        <span v-if="tab.pinned" class="tab__pin" title="已置顶">▲</span>
        <span class="tab__title">{{ tab.title }}</span>
        <span class="tab__badge" v-if="tab.type === 'micro'">{{ tab.appName }}</span>
        <span v-if="!tab.closable" class="tab__lock" title="不可关闭">🔒</span>
        <button v-if="tab.closable" class="tab__close" title="关闭" @click="onClose($event, tab)">×</button>
      </div>
    </div>

    <div class="tabbar__actions">
      <button @click="closeOthers(router)">关闭其他</button>
      <button @click="closeAll(router)">关闭全部</button>
    </div>
  </div>
</template>
