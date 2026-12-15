<script setup lang="ts">
defineProps<{ title: string, description?: string }>()
</script>
<template>
  <div class="p-setting">
    <slot name="icon" />
    <div><strong>{{ title }}</strong><small v-if="description">{{ description }}</small></div>
    <slot />
  </div>
</template>
