<script setup lang="ts">
import { t } from '../language'
import { PProgress } from '@pome-ui/vue'
</script>

<template>
  <PProgress :value="72" :label="t('下载进度')" style="width: 180px" />
</template>
