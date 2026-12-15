<script setup lang="ts">
withDefaults(defineProps<{ label: string, min?: number, max?: number, step?: number, disabled?: boolean }>(), { min: 0, max: 100, step: 1 })
const value = defineModel<number>({ default: 0 })
</script>
<template>
  <input v-model.number="value" type="range" class="p-slider" :min :max :step :disabled :aria-label="label"
    :style="{ '--percent': Math.max(0, Math.min(100, (value-min)/(max-min || 1)*100)) + '%' }">
</template>
