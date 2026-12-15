<script setup lang="ts">
import { t } from '../language'
import { ref } from 'vue'
import { PSidebar } from '@pome-ui/vue'

const items = [
  {value: 'home', label: t('概览'), icon: '⌂', color: '#1689ef'},
  {value: 'star', label: t('个人收藏'), icon: '★', color: '#ff9d12'},
  {value: 'files', label: t('归档'), icon: '▤', color: '#7f63e6'},
]
const current = ref('home')
</script>

<template>
  <PSidebar :label="t('资料分区')" :items="items" v-model="current" />
</template>
