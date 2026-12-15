<script setup lang="ts">
import { t } from '../language'
import { PBadge } from '@pome-ui/vue'
</script>

<template>
  <PBadge>{{ t('预览') }}</PBadge>
  <PBadge tone="green">{{ t('已完成') }}</PBadge>
  <PBadge tone="red">{{ t('重要') }}</PBadge>
</template>
