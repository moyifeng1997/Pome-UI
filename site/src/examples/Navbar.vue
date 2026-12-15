<script setup lang="ts">
import { t } from '../language'
import { ref } from 'vue'
import { PNavbar } from '@pome-ui/vue'

const items = [
  {value: 'book', label: t('文档')},
  {value: 'star', label: t('收藏')},
]
const current = ref('book')
</script>

<template>
  <PNavbar :label="t('资料导航')" :items="items" v-model="current" />
</template>
