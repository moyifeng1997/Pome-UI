<script setup lang="ts">
import { messages } from '../../core/locale'
import { computed } from 'vue'
import { integer } from '../../core/layout'

const props = withDefaults(defineProps<{
  label: string
  value: number
  precision?: number
  lang?: string
  locale?: string
}>(), { precision: 0 })
const formatter = computed(() => {
  const digits = integer(props.precision, 0, 20)
  return new Intl.NumberFormat(props.locale ?? strings.value.locale, { minimumFractionDigits: digits, maximumFractionDigits: digits })
})
const strings = computed(() => messages(props.lang))
</script>

<template>
  <div class="p-statistic" :lang="lang">
    <div>{{ label }}</div>
    <strong><slot name="prefix"/>{{ formatter.format(value) }}<slot name="suffix"/></strong>
    <slot />
  </div>
</template>
