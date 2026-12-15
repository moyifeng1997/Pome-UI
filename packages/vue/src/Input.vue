<script setup lang="ts">
const value = defineModel<string>({ default: '' })
</script>
<template><input v-model="value" class="p-input" /></template>
