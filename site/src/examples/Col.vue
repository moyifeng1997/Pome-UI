<script setup lang="ts">
import { t } from '../language'
import { PRow, PCol } from '@pome-ui/vue'
</script>

<template>
  <PRow :gutter="10">
    <PCol :span="16" :offset="4"><div class="tile">{{ t('偏移 4 · 跨 16') }}</div></PCol>
    <PCol :span="12" :sm="8"><div class="tile">{{ t('左侧') }}</div></PCol>
    <PCol :span="12" :sm="16"><div class="tile">{{ t('右侧') }}</div></PCol>
  </PRow>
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
</style>
