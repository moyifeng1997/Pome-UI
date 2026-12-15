<script setup lang="ts">
import { messages } from '../../core/locale'
defineProps<{lang?:string}>()
</script>
<template><span class="p-spin" role="status" :lang="lang" :aria-label="messages(lang).loading" /></template>
