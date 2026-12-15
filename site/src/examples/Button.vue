<script setup lang="ts">
import { t } from '../language'
import { ref } from 'vue'
import { PButton } from '@pome-ui/vue'

const loading = ref(false)
function save() {
  loading.value = true
  setTimeout(() => { loading.value = false }, 1200)
}
</script>

<template>
  <PButton :loading="loading" @click="save">{{ t('保存更改') }}</PButton>
  <PButton variant="secondary" @click="loading = false">{{ t('取消') }}</PButton>
</template>
