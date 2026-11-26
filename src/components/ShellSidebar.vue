<script setup>
import { computed, reactive } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { buildGroups } from '../config/apps'

const props = defineProps({ open: { type: Boolean, default: false } })
const emit = defineEmits(['navigate'])
const route = useRoute()
const router = useRouter()
const groups = buildGroups()

const expanded = reactive({ app1: true, app2: true, app3: true, app4: true })
const currentPath = computed(() => route.path)

function isActive(path) {
  return currentPath.value === path.replace(/\?.*$/, '')
}

function go(item) {
  const target = item.path || item.key
  router.push(target)
  emit('navigate')
}
</script>

<template>
  <aside class="sidebar" :class="{ 'is-open': props.open }">
    <div class="sidebar__brand">
      <span class="brand-mark">Q</span>
      <div>
        <strong>qiankun2</strong>
        <small>多页签保活模板</small>
      </div>
    </div>

    <div class="sidebar__body">
      <div v-for="group in groups" :key="group.key" class="nav-group">
        <div class="nav-group__label">{{ group.label }}</div>

        <template v-if="group.key === 'main'">
          <button
            v-for="item in group.items"
            :key="item.key"
            class="nav-item"
            :class="{ 'is-active': isActive(item.path) }"
            @click="go(item)"
          >
            <span class="nav-item__dot" />
            {{ item.title }}
          </button>
        </template>

        <template v-else>
          <div v-for="app in group.items" :key="app.key" class="nav-sub">
            <button class="nav-item nav-item--group" @click="expanded[app.name] = !expanded[app.name]">
              <span class="nav-badge">{{ app.badge }}</span>
              <span class="nav-sub__title">{{ app.title }}</span>
              <span class="nav-caret">{{ expanded[app.name] ? '−' : '+' }}</span>
            </button>
            <div v-show="expanded[app.name]" class="nav-children">
              <button
                v-for="child in app.children"
                :key="child.key"
                class="nav-item nav-item--child"
                :class="{ 'is-active': isActive(child.path) }"
                @click="go(child)"
              >
                {{ child.title }}
              </button>
            </div>
          </div>
        </template>
      </div>
    </div>

    <div class="sidebar__foot">Melt Tabs × qiankun</div>
  </aside>
</template>
