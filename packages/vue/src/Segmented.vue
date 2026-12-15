<script setup lang="ts">
import { computed, useId } from 'vue'
const props = defineProps<{ options: string[], label: string }>()
const value = defineModel<string>({ required: true })
const name = useId()
const active = computed(() => props.options.indexOf(value.value))
</script>

<template>
  <div role="radiogroup" class="p-segments" :aria-label="label">
    <i v-if="active >= 0" aria-hidden="true"
      :style="{ '--count': options.length, '--offset': active * 100 + '%' }" />
    <label v-for="item in options" :key="item">
      <input v-model="value" type="radio" :name :value="item">
      <span>{{ item }}</span>
    </label>
  </div>
</template>
