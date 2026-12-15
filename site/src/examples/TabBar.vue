<script setup lang="ts">
import { t } from '../language'
import { ref } from 'vue'
import { PTabBar } from '@pome-ui/vue'

const items = [
  {value: 'home', label: t('主页'), icon: '⌂'},
  {value: 'star', label: t('收藏'), icon: '★'},
  {value: 'user', label: t('账户'), icon: '◎'},
]
const current = ref('home')
</script>

<template>
  <PTabBar :label="t('工作区')" :items="items" v-model="current" />
</template>
