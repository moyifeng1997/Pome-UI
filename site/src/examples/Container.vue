<script setup lang="ts">
import { t } from '../language'
import { PContainer } from '@pome-ui/vue'
</script>

<template>
  <PContainer :max-width="440" :padding="24" class="bounds">
    <div class="tile">{{ t('居中内容') }}</div>
  </PContainer>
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
.bounds { padding-block: 14px; border-inline: 1px dashed var(--p-link) }
</style>
