<script setup lang="ts">
import { t } from './language'
import { exampleCode } from './code'
import { computed, ref } from 'vue'
import { Copy, Check } from 'lucide-vue-next'
const props = defineProps<{ code: string }>()
const snippet = computed(() => exampleCode(props.code).trim())
const status = ref('')
async function copy() {
  try {
    await navigator.clipboard.writeText(snippet.value)
    status.value = t('已复制')
  } catch {
    status.value = t('请手动选择代码')
  }
  setTimeout(() => { status.value = '' }, 1800)
}
</script>
<template>
  <div class="snippet">
    <button @click="copy"><Check v-if="status === t('已复制')" :size="15"/><Copy v-else :size="15"/>{{ status || t('复制') }}</button>
    <pre><code>{{ snippet }}</code></pre>
  </div>
</template>
