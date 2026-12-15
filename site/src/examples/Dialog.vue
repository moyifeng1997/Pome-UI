<script setup lang="ts">
import { t } from '../language'
import { ref } from 'vue'
import { PButton, PDialog } from '@pome-ui/vue'

const open = ref(false)
</script>

<template>
  <PButton @click="open = true">{{ t('打开对话框') }}</PButton>
  <PDialog v-model:open="open" :title="t('欢迎使用 Pome UI')" :description="t('按 Esc 键也能关闭此窗口。')">
    <PButton @click="open = false">{{ t('知道了') }}</PButton>
  </PDialog>
</template>
