<script setup lang="ts">
import type { GlassProps } from '../../core/glass'
import { vReflect } from './glass'

withDefaults(defineProps<GlassProps>(), { material:'regular', tint:'neutral' })
</script>

<template>
  <div class="p-glass p-glass-panel" :data-material="material" :data-tint="tint"
    v-reflect="!!interactive && material !== 'opaque'"><slot /></div>
</template>
