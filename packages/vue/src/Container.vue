<script setup lang="ts">
import { length, type LayoutSize } from '../../core/layout'

withDefaults(defineProps<{
  maxWidth?: LayoutSize
  padding?: LayoutSize
}>(), { maxWidth: 1200, padding: 'clamp(16px, 4%, 40px)' })
</script>

<template>
  <div class="p-container" :style="{ maxWidth: length(maxWidth), paddingInline: length(padding) }">
    <slot />
  </div>
</template>
