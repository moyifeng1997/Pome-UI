<script setup lang="ts">
import { messages } from '../../core/locale'
import { computed, watch } from 'vue'
import { pageItems } from '../../core/table'
import { integer } from '../../core/layout'

const props = withDefaults(defineProps<{
  lang?: string
  total: number
  pageSize?: number
  disabled?: boolean
  label?: string
}>(), { pageSize: 10 })
const page = defineModel<number>({ default: 1 })
const last = computed(() => Math.max(1, Math.ceil(
  integer(props.total, 0, Number.MAX_SAFE_INTEGER) / integer(props.pageSize, 1, Number.MAX_SAFE_INTEGER),
)))
const current = computed(() => integer(page.value, 1, last.value))
watch([last, page], () => {
  if (page.value !== current.value) page.value = current.value
}, { immediate: true })

// At most seven entries, even for very large data sets.
const items = computed(() => pageItems(current.value, last.value))
const strings = computed(() => messages(props.lang))
</script>

<template>
  <div class="p-pagination" role="navigation" :aria-label="label || strings.pagination" :lang="lang">
    <button type="button" :aria-label="strings.prev" :disabled="disabled || current === 1" @click="page = current - 1">
      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5"/></svg>
    </button>
    <template v-for="(item, i) in items" :key="item || -i">
      <button v-if="item" type="button" :aria-label="strings.page(item)"
        :aria-current="item === current ? 'page' : undefined" :disabled @click="page = item">{{ item }}</button>
      <span v-else aria-hidden="true">…</span>
    </template>
    <button type="button" :aria-label="strings.next" :disabled="disabled || current === last" @click="page = current + 1">
      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3 5 5-5 5"/></svg>
    </button>
  </div>
</template>
