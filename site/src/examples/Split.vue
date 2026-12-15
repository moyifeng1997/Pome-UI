<script setup lang="ts">
import { t } from '../language'
import { PSplit } from '@pome-ui/vue'
</script>

<template>
  <PSplit :sidebar-width="96" :min-content="180" :gap="10">
    <template #sidebar><div class="tile">{{ t('侧栏') }}</div></template>
    <div class="tile">{{ t('内容区') }}</div>
  </PSplit>
</template>

<style scoped>
.tile {
  display: grid;
  place-items: center;
  min-height: 38px;
  border-radius: 10px;
  background: color-mix(in srgb, var(--p-link) 12%, transparent);
  color: var(--p-link);
  font-size: 14px;
  font-weight: 550;
}
.tile { min-height: 84px }
:deep(.p-split-side) .tile { background: var(--p-accent); color: white }
</style>
