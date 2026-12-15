<script setup lang="ts">
import { length, type LayoutAlign, type LayoutJustify, type LayoutSize } from '../../core/layout'

withDefaults(defineProps<{
  gutter?: LayoutSize
  rowGap?: LayoutSize
  align?: LayoutAlign
  justify?: LayoutJustify
}>(), { gutter: 16 })
</script>

<template>
  <div class="p-row" :style="{
    '--p-gutter': length(gutter),
    rowGap: length(rowGap ?? gutter),
    alignItems: align,
    justifyContent: justify,
  }"><slot /></div>
</template>
