<script setup lang="ts">
import { t } from '../language'
import { ref } from 'vue'
import { PSlider } from '@pome-ui/vue'

const volume = ref(60)
</script>

<template>
  <PSlider v-model="volume" :label="t('音量')" style="width: 160px" />
  <span>{{ volume }}%</span>
</template>
