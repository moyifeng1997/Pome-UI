<script setup lang="ts">
import { t } from '../language'
import { ref } from 'vue'
import { PSearchInput } from '@pome-ui/vue'

const query = ref('')
</script>

<template>
  <div style="width: min(100%, 240px)">
    <PSearchInput v-model="query" :label="t('搜索项目')" :placeholder="t('搜索项目')"/>
  </div>
</template>
