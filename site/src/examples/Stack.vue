<script setup lang="ts">
import { t } from '../language'
import { PStack, PBadge } from '@pome-ui/vue'
</script>

<template>
  <PStack direction="horizontal" align="center" :gap="12" wrap>
    <PBadge>{{ t('设计') }}</PBadge>
    <PBadge tone="green">{{ t('开发') }}</PBadge>
    <PBadge>{{ t('测试') }}</PBadge>
  </PStack>
</template>
