<script setup>
import { reactive } from 'vue'
defineOptions({ name: 'FormPage' })

const form = reactive({ name: '', remark: '', city: '' })
</script>

<template>
  <div>
    <h3>表单（保活）</h3>
    <p class="tip">填写后切换 App1 其它页面或切到别的微应用，再回来内容仍在。</p>

    <div class="card">
      <div class="row"><label>姓名</label><input v-model="form.name" placeholder="姓名" /></div>
      <div class="row"><label>城市</label><input v-model="form.city" placeholder="城市" /></div>
      <div class="row"><label>备注</label><textarea v-model="form.remark" rows="3" placeholder="备注" style="flex: 1" /></div>
    </div>
    <p class="tip">当前值：{{ JSON.stringify(form) }}</p>
  </div>
</template>

<style scoped>
input,
textarea {
  padding: 6px 9px;
  border: 1px solid #dfe8f5;
  border-radius: 7px;
  font: inherit;
  min-width: 220px;
}
</style>
