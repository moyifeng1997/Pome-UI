<script setup lang="ts">
import { t } from '../language'
import { ref } from 'vue'
import { PDock } from '@pome-ui/vue'

const items = [
  {value: 'music', label: t('音乐'), icon: '♫', color: '#ff3861'},
  {value: 'list', label: t('清单'), icon: '✓', color: '#13ae6a'},
  {value: 'mail', label: t('邮件'), icon: '✉', color: '#0a84ff'},
  {value: 'settings', label: t('设置'), icon: '⚙', color: '#74798b'},
]
const current = ref('music')
</script>

<template>
  <PDock :label="t('快速访问')" :items="items" v-model="current" />
</template>
