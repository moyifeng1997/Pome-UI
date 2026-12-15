<script setup lang="ts">
import { computed } from 'vue'
import { gridTracks, length, type LayoutSize } from '../../core/layout'

const props = withDefaults(defineProps<{
  minWidth?: LayoutSize
  columns?: number | 'auto'
  gap?: LayoutSize
  rowGap?: LayoutSize
}>(), { minWidth: 240, columns: 'auto', gap: 16 })

const tracks = computed(() => gridTracks(props.columns, props.minWidth))
</script>

<template>
  <div class="p-grid" :style="{
    gridTemplateColumns: tracks,
    columnGap: length(gap),
    rowGap: length(rowGap ?? gap),
  }"><slot /></div>
</template>
