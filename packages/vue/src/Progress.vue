<script setup lang="ts">
defineProps<{ value: number, label: string }>()
</script>
<template><progress class="p-progress" max="100" :value :aria-label="label" /></template>
