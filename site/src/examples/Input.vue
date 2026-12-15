<script setup lang="ts">
import { t } from '../language'
import { ref } from 'vue'
import { PInput } from '@pome-ui/vue'

const name = ref('')
</script>

<template>
  <label style="display: grid; gap: 8px; width: min(100%, 220px)">
    {{ t('姓名') }}
    <PInput v-model="name" :placeholder="t('输入姓名')" :aria-label="t('姓名')" />
  </label>
</template>
