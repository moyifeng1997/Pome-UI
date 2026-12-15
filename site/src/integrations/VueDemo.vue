<script setup>
import { t } from '../language'
import { animate } from '@pome-ui/motion'
import { ref, onUnmounted } from 'vue'
import { columns, rows } from './files.js'

const table = ref(null)
let motion
function replay() {
  motion = animate(table.value, 'rise', { duration: 550 })
}
onUnmounted(() => motion?.cancel())
const query = ref('')
const small = ref(false)
const view = ref('all')
const selected = ref([])
</script>

<template>
  <pome-card>
    <div class="surface-demo">
      <pome-glass material="thin" tint="blue" interactive><strong>Liquid Glass</strong> · Vue 3</pome-glass>
    </div>
    <pome-navbar :label="t('文件类型')" :value="view" @change="view = $event.detail"
      :items="[{value:'all',label:t('全部')},{value:'pdf',label:'PDF'}]" />
    <div class="line">
      <pome-setting-row :heading="t('只看小文件')">
        <pome-switch :label="t('只看小文件')" :checked="small" @change="small = $event.target.checked" />
      </pome-setting-row>
      <pome-search-input :label="t('搜索文件')" :value="query" @input="query = $event.target.value" />
    </div>
    <div class="line">
      <output>{{ t('Vue 已选择') }} {{ selected.length }} {{ t('项') }}</output>
      <pome-button variant="secondary" @click="replay">{{ t('重播表格动画') }}</pome-button>
    </div>
    <pome-table ref="table" :label="t('文件列表')" :selectable="true" page-size="3" :query="query"
      :columns="columns" :rows="rows.filter(r => (!small || r.size < 10) && (view === 'all' || r.name.endsWith('.pdf')))"
      :selected="selected" @selection-change="selected = $event.detail" />
  </pome-card>
</template>
