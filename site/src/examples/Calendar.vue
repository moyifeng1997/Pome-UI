<script setup lang="ts">
import { ref } from 'vue'
import { PCalendar } from '@pome-ui/vue'

const date = ref(new Date())
</script>

<template>
  <PCalendar v-model="date" style="max-width: 260px" />
</template>
