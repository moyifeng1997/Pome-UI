<script setup lang="ts">
import { PRow, PCol } from '@pome-ui/vue'
</script>

<template>
  <PRow :gutter="10">
    <PCol :span="24"><div class="tile">24</div></PCol>
    <PCol v-for="i in 2" :key="i" :span="12"><div class="tile">12</div></PCol>
    <PCol v-for="i in 3" :key="'third'+i" :span="8"><div class="tile">8</div></PCol>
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
