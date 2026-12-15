<script setup lang="ts">
import { ref } from 'vue'
defineProps<{ name: string, src?: string }>()
const failed = ref<string>()
</script>
<template>
  <span class="p-avatar" role="img" :aria-label="name">
    <img v-if="src && failed !== src" :src alt="" @error="failed = src">
    <template v-else>{{ [...name.trim()].slice(0, 2).join('').toUpperCase() }}</template>
  </span>
</template>
