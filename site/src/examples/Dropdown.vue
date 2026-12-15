<script setup lang="ts">
import { t } from '../language'
import { ref } from 'vue'
import { PDropdown } from '@pome-ui/vue'

const items = [
  {value: 'date', label: t('按时间')},
  {value: 'title', label: t('按名称')},
  {value: 'size', label: t('按大小')},
]
const current = ref('date')
</script>

<template>
  <PDropdown :label="t('排序方式')" :items="items" @choose="current = $event" />
  <output>{{ items.find(item => item.value === current)?.label }}</output>
</template>
