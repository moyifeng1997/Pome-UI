<script setup lang="ts">
defineProps<{ variant?: 'primary' | 'secondary' | 'danger', disabled?: boolean, loading?: boolean }>()
</script>
<template>
  <button type="button" class="p-button" :data-variant="variant" :aria-busy="loading" :disabled="disabled || loading">
    <span v-if="loading" class="p-spin" aria-hidden="true" />
    <span class="p-button-label"><slot /></span>
  </button>
</template>
