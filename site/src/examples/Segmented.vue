<script setup lang="ts">
import { t } from '../language'
import { ref } from 'vue'
import { PSegmented } from '@pome-ui/vue'

const period = ref(t('周'))
</script>

<template>
  <PSegmented v-model="period" :options="[t('日'), t('周'), t('月'), t('年')]" :label="t('统计周期')" />
</template>
