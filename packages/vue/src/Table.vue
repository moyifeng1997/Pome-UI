<script setup lang="ts" generic="T extends object">
import { messages } from '../../core/locale'
import { computed, watch } from 'vue'
import { integer, length, type LayoutSize } from '../../core/layout'
import { tableRows, type TableKey, type TableColumn, type TableSort } from '../../core/table'
import PCheckbox from './Checkbox.vue'
import PPagination from './Pagination.vue'
import PSkeleton from './Skeleton.vue'
import PEmpty from './Empty.vue'

const props = withDefaults(defineProps<{
  lang?: string
  rows: readonly T[]
  columns: readonly TableColumn<T>[]
  rowKey: Extract<keyof T, string> | ((row: T) => TableKey)
  label: string
  query?: string
  pageSize?: number
  selectable?: boolean
  loading?: boolean
  striped?: boolean
  compact?: boolean
  maxHeight?: LayoutSize
}>(), { query: '' })

const strings = computed(() => messages(props.lang))
const selected = defineModel<TableKey[]>('selected', { default: () => [] })
const page = defineModel<number>('page', { default: 1 })
const sort = defineModel<TableSort | null>('sort', { default: null })

function keyOf(row: T) {
  const key = typeof props.rowKey === 'function' ? props.rowKey(row) : row[props.rowKey]
  if (typeof key !== 'number' && typeof key !== 'string') {
    throw new TypeError('PTable: '+strings.value.rowKey)
  }
  return key
}

const results = computed(() => tableRows(props.rows, props.columns, props.query, sort.value, strings.value.locale))
const size = computed(() => integer(props.pageSize ?? 0, 0, Number.MAX_SAFE_INTEGER))
const last = computed(() => size.value ? Math.max(1, Math.ceil(results.value.length / size.value)) : 1)
const current = computed(() => integer(page.value, 1, last.value))
const visible = computed(() => {
  if (!size.value) return results.value
  const start = (current.value - 1) * size.value
  return results.value.slice(start, start + size.value)
})

watch([() => props.query, size, sort], () => { page.value = 1 })
watch([page, last, () => props.loading], () => {
  if (!props.loading && page.value !== current.value) page.value = current.value
}, { immediate: true })

const selectedKeys = computed(() => new Set(selected.value))
const pageKeys = computed(() => visible.value.map(keyOf))
const checkedCount = computed(() => pageKeys.value.filter(k => selectedKeys.value.has(k)).length)
const allChecked = computed(() => checkedCount.value > 0 && checkedCount.value === pageKeys.value.length)

function toggle(keys: TableKey[], checked: boolean) {
  const next = new Set(selectedKeys.value)
  for (const key of keys) {
    if (checked) next.add(key)
    else next.delete(key)
  }
  selected.value = [...next]
}
function changeSort(key: string) {
  const previous = sort.value
  if (previous?.key !== key) sort.value = { key, order: 'asc' }
  else if (previous.order === 'asc') sort.value = { key, order: 'desc' }
  else sort.value = null
}
function sortState(key: string) {
  if (sort.value?.key !== key) return 'none'
  return sort.value.order === 'asc' ? 'ascending' : 'descending'
}
</script>

<template>
  <div class="p-table" :lang="lang" :class="{ 'p-table-striped': striped, 'p-table-compact': compact }" :aria-busy="loading">
    <div class="p-table-scroll" tabindex="0" role="region" :aria-label="label + strings.scroll"
      :style="{ maxHeight: maxHeight != null ? length(maxHeight) : undefined }">
      <table :aria-label="label">
        <thead>
          <tr>
            <th v-if="selectable" scope="col" class="p-pick">
              <PCheckbox :model-value="allChecked" :label="strings.selectPage"
                :indeterminate="checkedCount > 0 && !allChecked" :disabled="loading || !visible.length"
                @update:model-value="toggle(pageKeys, $event)" />
            </th>
            <th v-for="col in columns" :key="col.key" scope="col"
              :aria-sort="col.sortable ? sortState(col.key) : undefined"
              :style="{ textAlign: col.align, width: col.width != null ? length(col.width) : undefined }">
              <button v-if="col.sortable" type="button" :disabled="loading" @click="changeSort(col.key)">
                {{ col.title }}
                <svg width="12" height="16" viewBox="0 0 12 16" aria-hidden="true">
                  <path d="m3 6 3-3 3 3"/><path d="m3 10 3 3 3-3"/>
                </svg>
              </button>
              <template v-else>{{ col.title }}</template>
            </th>
          </tr>
        </thead>
        <tbody v-if="loading">
          <tr v-for="n in Math.min(5, size || 4)" :key="n">
            <td v-if="selectable" class="p-pick"><PSkeleton :width="18" :height="18"/></td>
            <td v-for="col in columns" :key="col.key"><PSkeleton :width="n % 2 ? '80%' : '60%'"/></td>
          </tr>
        </tbody>
        <tbody v-else>
          <tr v-for="(row, i) in visible" :key="pageKeys[i]" :class="{ 'is-picked': selectable && selectedKeys.has(pageKeys[i]) }">
            <td v-if="selectable" class="p-pick">
              <PCheckbox :label="strings.row + pageKeys[i]" :model-value="selectedKeys.has(pageKeys[i])"
                @update:model-value="toggle([pageKeys[i]], $event)" />
            </td>
            <td v-for="col in columns" :key="col.key" :style="{ textAlign: col.align }">
              <slot :name="'cell-' + col.key" :row :column="col" :value="row[col.key as keyof T]">
                {{ row[col.key as keyof T] ?? '—' }}
              </slot>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <div v-if="!loading && !visible.length" class="p-table-empty" role="status">
      <slot name="empty"><PEmpty :title="query.trim() ? strings.noResults : strings.empty"/></slot>
    </div>
    <div v-if="size && !loading && results.length" class="p-table-footer">
      <span role="status">{{ strings.total(results.length, selectable ? selected.length : 0) }}</span>
      <PPagination :lang="lang" v-if="last > 1" :model-value="current" :total="results.length" :page-size="size"
        @update:model-value="page = $event"/>
    </div>
  </div>
</template>
