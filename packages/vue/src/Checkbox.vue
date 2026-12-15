<script setup lang="ts">
const value = defineModel<boolean>({ default: false })
defineProps<{ disabled?: boolean, label?: string, indeterminate?: boolean }>()
</script>
<template>
  <label class="p-check">
    <input v-model="value" type="checkbox" :disabled :aria-label="label" :indeterminate.prop="!!indeterminate">
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18">
      <path :d="indeterminate ? 'M4 9h10' : 'M4 9.2 7.4 12.5 14 5.4'" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
    <slot />
  </label>
</template>
