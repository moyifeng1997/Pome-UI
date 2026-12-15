<script setup lang="ts">
import { t } from '../language'
import { PTooltip, PButton } from '@pome-ui/vue'
</script>

<template>
  <PTooltip :text="t('保存到个人收藏')">
    <PButton variant="secondary">{{ t('悬停查看') }}</PButton>
  </PTooltip>
</template>
