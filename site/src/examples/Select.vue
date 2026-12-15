<script setup lang="ts">
import { t } from '../language'
import { ref } from 'vue'
import { PSelect } from '@pome-ui/vue'

const language = ref(t('简体中文'))
</script>

<template>
  <label style="display: grid; gap: 8px; width: min(100%, 220px)">
    {{ t('语言') }}
    <PSelect v-model="language" :options="[t('简体中文'), 'English', t('日本語')]" :label="t('语言')" />
  </label>
</template>
