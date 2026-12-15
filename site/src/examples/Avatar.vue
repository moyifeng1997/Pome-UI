<script setup lang="ts">
import { t } from '../language'
import { PAvatar } from '@pome-ui/vue'
</script>

<template>
  <PAvatar name="Pi" />
  <PAvatar :name="t('小林')" />
</template>
