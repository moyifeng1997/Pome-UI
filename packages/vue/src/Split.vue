<script setup lang="ts">
import { length, type LayoutSize } from '../../core/layout'

withDefaults(defineProps<{
  sidebarWidth?: LayoutSize
  minContent?: LayoutSize
  gap?: LayoutSize
}>(), { sidebarWidth: 240, minContent: 420, gap: 20 })
</script>

<template>
  <div class="p-split" :style="{ gap: length(gap) }">
    <div class="p-split-side" :style="{ flexBasis: length(sidebarWidth) }"><slot name="sidebar" /></div>
    <div class="p-split-body" :style="{ minInlineSize: `min(100%, ${length(minContent)})` }"><slot /></div>
  </div>
</template>
