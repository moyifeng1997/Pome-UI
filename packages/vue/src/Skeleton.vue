<script setup lang="ts">
import { length, type LayoutSize } from '../../core/layout'
withDefaults(defineProps<{
  width?: LayoutSize
  height?: LayoutSize
  circle?: boolean
}>(), { width: '100%', height: 14 })
</script>

<template>
  <span class="p-skeleton" aria-hidden="true" :style="{
    width: length(circle ? height : width),
    height: length(height),
    borderRadius: circle ? '50%' : undefined,
  }"/>
</template>
