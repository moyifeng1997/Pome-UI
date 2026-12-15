<script setup lang="ts">
import { PopoverRoot, PopoverTrigger, PopoverPortal, PopoverContent } from 'reka-ui'
defineProps<{ label: string }>()
</script>
<template>
  <PopoverRoot>
    <PopoverTrigger as-child><slot name="trigger" /></PopoverTrigger>
    <PopoverPortal><PopoverContent class="p-card p-popover" :aria-label="label" :side-offset="8" :collision-padding="12"><slot /></PopoverContent></PopoverPortal>
  </PopoverRoot>
</template>
