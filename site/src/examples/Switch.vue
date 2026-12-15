<script setup lang="ts">
import { t } from '../language'
import { ref } from 'vue'
import { PSwitch } from '@pome-ui/vue'

const on = ref(true)
</script>

<template>
  <label style="display: flex; align-items: center; gap: 32px">
    {{ t('允许通知') }}
    <PSwitch v-model="on" :label="t('允许通知')" />
  </label>
</template>
