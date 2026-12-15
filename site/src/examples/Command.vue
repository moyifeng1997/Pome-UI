<script setup lang="ts">
import { t } from '../language'
import { ref } from 'vue'
import { PCommand, PButton } from '@pome-ui/vue'

const items = [
  {value: 'create', label: t('新建项目'), icon: '＋'},
  {value: 'files', label: t('查看文件'), icon: '▤'},
  {value: 'search', label: t('搜索内容'), icon: '⌕'},
]
const current = ref('')
const open = ref(false)
</script>

<template>
  <PButton @click="open = true">{{ t('搜索命令') }}</PButton>
  <PCommand v-model:open="open" :label="t('搜索操作')" :items="items" @choose="current = $event" />
  <output>{{ items.find(item => item.value === current)?.label }}</output>
</template>
