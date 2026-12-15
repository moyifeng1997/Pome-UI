<script setup lang="ts">
import type { GlassProps } from '../../core/glass'
import { vReflect } from './glass'

defineProps<GlassProps & { glass?: boolean }>()
</script>

<template>
  <div class="p-card" :class="{ 'p-glass': glass || material }" :data-material="material" :data-tint="tint"
    v-reflect="!!(glass || material) && !!interactive && material !== 'opaque'"><slot /></div>
</template>
