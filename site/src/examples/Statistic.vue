<script setup lang="ts">
import { t } from '../language'
import { PStatistic } from '@pome-ui/vue'
</script>

<template>
  <PStatistic :label="t('本月下载量')" :value="12846">
    <template #suffix><small>{{ t('次') }}</small></template>
  </PStatistic>
</template>
