<script setup lang="ts">
import { SwitchRoot, SwitchThumb } from 'reka-ui'
defineProps<{ label: string, disabled?: boolean }>()
const value = defineModel<boolean>({ default: false })
</script>
<template>
  <SwitchRoot v-model="value" class="p-switch" :disabled="disabled" :aria-label="label"><SwitchThumb /></SwitchRoot>
</template>
