<script setup lang="ts">
import { t } from '../language'
import { computed, ref, watch } from 'vue'
import {
  PTable, PBadge, PEmpty, PSearchInput, PSelect,
  type TableColumn, type TableKey,
} from '@pome-ui/vue'

const files = [
  { id: 1, name: t('设计规范.pdf'), status: t('已完成'), size: 12.5, date: '2026-12-15' },
  { id: 2, name: t('界面原型.fig'), status: t('进行中'), size: 8.2, date: '2026-12-14' },
  { id: 3, name: t('用户调研.xlsx'), status: t('已完成'), size: 2.4, date: '2026-12-12' },
  { id: 4, name: t('图标资源.zip'), status: t('进行中'), size: 36.1, date: '2026-12-11' },
  { id: 5, name: t('交付清单.xlsx'), status: t('已完成'), size: 1.2, date: '2026-12-10' },
  { id: 6, name: t('组件规范.pdf'), status: t('进行中'), size: 5.6, date: '2026-12-09' },
  { id: 7, name: t('首页设计.fig'), status: t('已完成'), size: 21.9, date: '2026-12-08' },
  { id: 8, name: t('测试报告.pdf'), status: t('已完成'), size: 4.3, date: '2026-12-07' },
  { id: 9, name: t('品牌素材.zip'), status: t('已完成'), size: 64.8, date: '2026-12-05' },
  { id: 10, name: t('需求文档.pdf'), status: t('已完成'), size: 8.8, date: '2026-12-01' },
]
const columns: TableColumn<typeof files[number]>[] = [
  { key: 'name', title: t('文件名'), sortable: true },
  { key: 'status', title: t('状态') },
  { key: 'size', title: t('大小'), sortable: true, align: 'right' },
  { key: 'date', title: t('修改日期'), sortable: true, align: 'right' },
]
const query = ref('')
const status = ref(t('全部状态'))
const page = ref(1)
const selected = ref<TableKey[]>([])
const rows = computed(() => files.filter(f => status.value === t('全部状态') || f.status === status.value))
watch(status, () => { page.value = 1 })
</script>

<template>
  <div class="files">
    <div class="tools">
      <strong>{{ t('项目文件') }}</strong>
      <button v-if="selected.length" type="button" @click="selected = []">{{ t('取消选择') }}</button>
      <PSearchInput v-model="query" :label="t('搜索文件')" :placeholder="t('搜索文件')"/>
      <PSelect v-model="status" :label="t('文件状态')" :options="[t('全部状态'), t('已完成'), t('进行中')]"/>
    </div>
    <div class="hint">{{ t('左右滑动表格，查看更多列') }}</div>
    <PTable v-model:selected="selected" v-model:page="page" :label="t('项目文件')"
      :rows :columns row-key="id" :query :page-size="4" selectable>
      <template #cell-name="{ row }">
        <span class="file">
          <span class="format" :data-ext="row.name.split('.').pop()" aria-hidden="true">
            {{ row.name.split('.').pop()?.toUpperCase() }}
          </span>
          {{ row.name }}
        </span>
      </template>
      <template #cell-status="{ row }">
        <PBadge :tone="row.status === t('已完成') ? 'green' : 'blue'">{{ row.status }}</PBadge>
      </template>
      <template #cell-size="{ row }">{{ row.size.toFixed(1) }} MB</template>
      <template #empty>
        <PEmpty :title="t('没有匹配的文件')">
          <button type="button" @click="query = ''; status = t('全部状态')">{{ t('清除条件') }}</button>
        </PEmpty>
      </template>
    </PTable>
  </div>
</template>

<style scoped>
.files { width: 100%; min-width: 0; container-type: inline-size }
.tools, .file { display: flex; align-items: center; gap: 12px }
.tools { flex-wrap: wrap; margin-bottom: 15px }
.tools strong { font-size: 18px; margin-right: auto }
.tools .p-search-input { width: 210px }
.files .tools select { width: auto }
.files button { font: inherit; color: var(--p-link); border: 0; background: transparent; cursor: pointer }
.file { font-weight: 500 }
.format {
  width: 34px; height: 34px; display: grid; place-items: center;
  font-size: 10px; font-weight: 650; border-radius: 9px;
  background: #0965d2; color: white; box-shadow: var(--p-edge);
}
.format[data-ext="pdf"] { background: #d33e42 }
.format[data-ext="xlsx"] { background: #168049 }
.format[data-ext="fig"] { background: #7849d8 }
.hint { display: none }
@container (max-width: 535px) {
  .hint { display: block; margin: -4px 0 8px; color: var(--p-muted); font-size: 12px }
}
@container (max-width: 590px) {
  .tools strong { flex: 1 0 51% }
  .tools .p-search-input { flex: 1 0 51% }
  .tools { gap: 8px }
}
</style>
