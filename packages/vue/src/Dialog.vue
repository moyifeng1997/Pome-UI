<script setup lang="ts">
import { computed } from 'vue'
import { messages } from '../../core/locale'
import { DialogRoot, DialogPortal, DialogOverlay, DialogContent, DialogTitle, DialogDescription, DialogClose } from 'reka-ui'
const props = defineProps<{ lang?: string, title: string, description: string }>()
const open = defineModel<boolean>('open', { default: false })
const strings = computed(() => messages(props.lang))
</script>
<template>
  <DialogRoot v-model:open="open">
    <DialogPortal>
      <DialogOverlay class="p-overlay" />
      <DialogContent :lang="lang" class="p-card p-dialog">
        <DialogTitle>{{ title }}</DialogTitle>
        <DialogDescription>{{ description }}</DialogDescription>
        <DialogClose class="p-close" :aria-label="strings.close">×</DialogClose>
        <slot />
      </DialogContent>
    </DialogPortal>
  </DialogRoot>
</template>
