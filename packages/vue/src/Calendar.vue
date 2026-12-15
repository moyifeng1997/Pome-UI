<script setup lang="ts">
import { messages } from '../../core/locale'
import { ref, computed, watch } from 'vue'
const value = defineModel<Date>({ default: () => new Date() })
const month = ref(value.value)
watch(value, date => { month.value = date })
const year = computed(() => month.value.getFullYear())
const index = computed(() => month.value.getMonth())
const first = computed(() => new Date(year.value, index.value, 1).getDay())
const count = computed(() => new Date(year.value, index.value + 1, 0).getDate())
const props = defineProps<{lang?:string}>()
function move(delta: number) {
  month.value = new Date(year.value, index.value + delta, 1)
}
function selected(day: number) {
  return value.value.getFullYear() === year.value && value.value.getMonth() === index.value && value.value.getDate() === day
}
const strings = computed(() => messages(props.lang))
</script>
<template>
  <section class="p-calendar" :aria-label="strings.calendar" :lang="lang">
    <header>
      <strong aria-live="polite">{{ strings.month(year,index) }}</strong>
      <button v-for="delta in [-1, 1]" :key="delta" type="button" :aria-label="delta < 0 ? strings.prevMonth : strings.nextMonth" @click="move(delta)">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path :d="delta < 0 ? 'M10 3L5 8l5 5' : 'M6 3l5 5-5 5'" /></svg>
      </button>
    </header>
    <div class="p-days">
      <span v-for="w in strings.weekdays" :key="w">{{ w }}</span>
      <i v-for="i in first" :key="'i'+i" />
      <button v-for="day in count" :key="day" type="button" :aria-pressed="selected(day)"
        :aria-label="strings.date(year,index,day)" @click="value = new Date(year, index, day)">{{ day }}</button>
    </div>
  </section>
</template>
