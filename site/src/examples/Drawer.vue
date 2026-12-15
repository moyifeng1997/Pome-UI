<script setup lang="ts">
import { t } from '../language'
import { ref } from 'vue'
import { PButton, PDrawer, PSwitch, PSettingRow } from '@pome-ui/vue'
const open = ref(false)
const enabled = ref(true)
</script>

<template>
  <PButton @click="open = true">{{ t('查看偏好') }}</PButton>
  <PDrawer v-model:open="open" :heading="t('通知偏好')">
    <PSettingRow :title="t('接收更新')">
      <PSwitch :label="t('接收更新')" v-model="enabled" />
    </PSettingRow>
  </PDrawer>
</template>
