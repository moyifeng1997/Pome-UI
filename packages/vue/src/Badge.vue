<script setup lang="ts">
defineProps<{ tone?: 'blue' | 'green' | 'red' }>()
</script>
<template><span class="p-badge" :data-tone="tone"><slot /></span></template>
