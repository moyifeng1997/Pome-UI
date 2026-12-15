<script setup lang="ts">
import { t } from '../language'
import { ref } from 'vue'
import { PButton, PToast } from '@pome-ui/vue'
const open = ref(false)
</script>

<template>
  <PButton @click="open = true">{{ t('显示提示') }}</PButton>
  <PToast v-model:open="open" :message="t('已保存到本机')" />
</template>
