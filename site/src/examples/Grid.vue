<script setup lang="ts">
import { PGrid } from '@pome-ui/vue'
</script>

<template>
  <PGrid :min-width="132" :gap="10">
    <div v-for="i in 6" :key="i" class="tile">{{ i }}</div>
  </PGrid>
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
