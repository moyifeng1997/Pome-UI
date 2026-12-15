<script setup lang="ts">
defineProps<{ options: string[], label: string }>()
const value = defineModel<string>({ required: true })
</script>
<template>
  <select v-model="value" class="p-input" :aria-label="label">
    <option v-for="item in options" :key="item">{{ item }}</option>
  </select>
</template>
