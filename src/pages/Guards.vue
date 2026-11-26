<script setup>
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import KeepAliveProbe from '../components/KeepAliveProbe.vue'
import { tabState } from '../store/tabs'
import { demoState, setDirty } from '../store/demo'

const router = useRouter()
const route = useRoute()
const form = ref({ name: '', remark: '' })
const enterTimes = ref(1)
const saveTimes = ref(0)

const dirty = computed(() => demoState.dirty)

function markDirty() {
  setDirty(true)
}
function save() {
  setDirty(false)
  saveTimes.value += 1
}

function beforeLeaveConfirm(target) {
  return new Promise((resolve) => {
    if (!demoState.dirty) return resolve(true)
    const ok = window.confirm(`表单还没保存，确定离开到 ${target} 吗？`)
    resolve(ok)
  })
}
</script>

<template>
  <div class="page">
    <h2 class="page-title">页面级守卫演示</h2>

    <KeepAliveProbe />

    <p class="tip">
      本页注册了页面级守卫：只要表单处于「未保存」状态，切换页签或关闭页签都会先弹确认框。守卫返回
      <code>false</code> 就会阻止操作。
    </p>

    <el-form label-width="90px" class="form">
      <el-form-item label="姓名">
        <el-input v-model="form.name" placeholder="随便改点内容" @input="markDirty" />
      </el-form-item>
      <el-form-item label="备注">
        <el-input
          v-model="form.remark"
          type="textarea"
          :rows="3"
          placeholder="这里代表还没保存的业务表单"
          @input="markDirty"
        />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="save">保存（清除未保存状态）</el-button>
        <el-button @click="markDirty">标记为未保存</el-button>
        <el-tag :type="dirty ? 'danger' : 'success'" effect="plain">{{ dirty ? '未保存' : '已保存' }}</el-tag>
      </el-form-item>
    </el-form>

    <el-descriptions :column="3" border size="small">
      <el-descriptions-item label="tabId">{{ tabState.activeKey }}</el-descriptions-item>
      <el-descriptions-item label="进入次数">{{ enterTimes }}</el-descriptions-item>
      <el-descriptions-item label="保存次数">{{ saveTimes }}</el-descriptions-item>
    </el-descriptions>

    <el-alert
      class="hint"
      type="info"
      :closable="false"
      title="离开本页（点其他菜单 / 页签）会触发 router 的 beforeEach 守卫：未保存时弹确认，取消则停在当前页。"
    />
  </div>
</template>
