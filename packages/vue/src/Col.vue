<script setup lang="ts">
import { computed } from 'vue'
import { columnStyles, type ColumnSize } from '../../core/layout'

const props = withDefaults(defineProps<{
  span?: number
  offset?: number
  xs?: ColumnSize
  sm?: ColumnSize
  md?: ColumnSize
  lg?: ColumnSize
  xl?: ColumnSize
}>(), { span: 24, offset: 0 })

const sizes = computed(() => columnStyles(props))
</script>

<template>
  <div class="p-col" :style="sizes"><slot /></div>
</template>
