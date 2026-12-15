<script setup lang="ts">
import { computed } from 'vue'
import { messages } from '../../core/locale'
const props = defineProps<{ lang?: string, title?: string, description?: string }>()
const strings = computed(() => messages(props.lang))
</script>

<template>
  <div class="p-empty" :lang="lang">
    <slot name="icon">
      <svg width="44" height="40" viewBox="0 0 44 40" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true">
        <path d="M5 22 12 8h20l7 14" opacity=".65"/>
        <path d="M5 22h10l3 5h8l3-5h10v8a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4Z" fill="currentColor" fill-opacity=".09"/>
      </svg>
    </slot>
    <strong>{{ title ?? strings.empty }}</strong>
    <div v-if="description">{{ description }}</div>
    <slot />
  </div>
</template>
