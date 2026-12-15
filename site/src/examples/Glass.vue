<script setup lang="ts">
import { t } from '../language'
import { PGlass } from '@pome-ui/vue'
</script>

<template>
  <PGlass material="thin" tint="blue" interactive>
    <strong>Liquid Glass</strong>
    <div>{{ t('移动指针查看高光') }}</div>
  </PGlass>
</template>
