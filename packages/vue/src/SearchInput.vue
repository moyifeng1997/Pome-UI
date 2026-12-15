<script setup lang="ts">
import { computed, ref } from 'vue'
import { messages } from '../../core/locale'

defineOptions({ inheritAttrs: false })
const props = defineProps<{ label: string, placeholder?: string, disabled?: boolean, lang?: string }>()
const value = defineModel<string>({ default: '' })
const input = ref<HTMLInputElement>()
function clear() {
  value.value = ''
  input.value?.focus()
}
function escape(event: KeyboardEvent) {
  if (!value.value || event.isComposing) return
  event.stopPropagation()
  event.preventDefault()
  clear()
}
const strings = computed(() => messages(props.lang))
</script>

<template>
  <div class="p-search-input" :lang="lang">
    <svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
      <circle cx="8.5" cy="8.5" r="6.4"/><path d="m13.3 13.3 4.5 4.5" stroke-linecap="round"/>
    </svg>
    <input ref="input" v-bind="$attrs" v-model="value" class="p-input" type="search"
      :aria-label="label" :disabled :placeholder="placeholder ?? strings.search" @keydown.esc="escape">
    <button v-if="value && !disabled" type="button" :aria-label="strings.clear" @click="clear">
      <svg width="17" height="17" viewBox="0 0 18 18" aria-hidden="true">
        <circle cx="9" cy="9" r="8" fill="currentColor"/>
        <path d="m6.4 6.4 5.2 5.2m0-5.2-5.2 5.2" stroke="var(--p-field)" stroke-width="1.6" stroke-linecap="round"/>
      </svg>
    </button>
  </div>
</template>
