<script setup lang="ts">
import { ref } from 'vue'
import { PPagination } from '@pome-ui/vue'

const page = ref(2)
</script>

<template>
  <PPagination v-model="page" :total="46" :page-size="10"/>
</template>
