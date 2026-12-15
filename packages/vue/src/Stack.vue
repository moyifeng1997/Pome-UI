<script setup lang="ts">
import { length, type LayoutAlign, type LayoutJustify, type LayoutSize } from '../../core/layout'

withDefaults(defineProps<{
  direction?: 'vertical' | 'horizontal'
  gap?: LayoutSize
  align?: LayoutAlign
  justify?: LayoutJustify
  wrap?: boolean
}>(), { direction: 'vertical', gap: 12 })
</script>

<template>
  <div class="p-stack" :style="{
    flexDirection: direction === 'vertical' ? 'column' : 'row',
    flexWrap: wrap ? 'wrap' : 'nowrap',
    gap: length(gap),
    alignItems: align,
    justifyContent: justify,
  }"><slot /></div>
</template>
