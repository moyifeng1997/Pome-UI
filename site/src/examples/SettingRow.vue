<script setup lang="ts">
import { t } from '../language'
import { ref } from 'vue'
import { PSettingRow, PSwitch } from '@pome-ui/vue'

const auto = ref(false)
</script>

<template>
  <PSettingRow :title="t('自动更新')" :description="t('连接 Wi-Fi 时更新')">
    <PSwitch v-model="auto" :label="t('自动更新')" />
  </PSettingRow>
</template>
