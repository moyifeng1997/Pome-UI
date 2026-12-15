<script setup lang="ts">
import { t } from '../language'
import { PPopover, PButton, PSettingRow } from '@pome-ui/vue'
</script>

<template>
  <PPopover :label="t('我的账户')">
    <template #trigger><PButton variant="secondary">{{ t('我的账户') }}</PButton></template>
    <PSettingRow :title="t('小林')" :description="t('个人工作空间')" />
  </PPopover>
</template>
