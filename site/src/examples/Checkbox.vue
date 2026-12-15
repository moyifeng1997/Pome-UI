<script setup lang="ts">
import { t } from '../language'
import { ref } from 'vue'
import { PCheckbox } from '@pome-ui/vue'

const remember = ref(true)
</script>

<template>
  <PCheckbox v-model="remember">{{ t('记住我的选择') }}</PCheckbox>
</template>
