<script setup lang="ts">
import { t } from '../language'
import { PEmpty } from '@pome-ui/vue'
</script>

<template>
  <PEmpty :title="t('暂无收藏')" :description="t('收藏的文件会出现在这里。')"/>
</template>
