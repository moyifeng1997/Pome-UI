<script setup lang="ts">
import { computed, onUnmounted, ref, watch } from 'vue'
import { Check, ChevronDown, Copy } from 'lucide-vue-next'
import { t } from './language'
import { packageIds, type PackageId } from './npmPackages'

const props = defineProps<{ id?: PackageId }>()
const selected = ref<PackageId>('elements')
const name = computed(() => '@pome-ui/' + (props.id ?? selected.value))
const command = computed(() => 'npm install ' + name.value)
const feedback = ref('')
const commandText = ref<HTMLElement>()
let timer: ReturnType<typeof setTimeout>
watch(name, () => { feedback.value = '' })
onUnmounted(() => clearTimeout(timer))
async function copy() {
  const text = command.value
  try {
    await navigator.clipboard.writeText(text)
    if (text !== command.value) return
    feedback.value = t('已复制')
  } catch {
    if (text !== command.value) return
    if (commandText.value) window.getSelection()?.selectAllChildren(commandText.value)
    feedback.value = t('请手动选择代码')
  }
  clearTimeout(timer)
  timer = setTimeout(() => { feedback.value = '' }, 2000)
}
</script>

<template>
  <div class="npm-install">
    <span ref="commandText" class="command" dir="ltr">npm install <span>{{ name }}</span></span>
    <label v-if="!id">
      <ChevronDown :size="15" aria-hidden="true"/>
      <select v-model="selected" :aria-label="t('选择 npm 包')">
        <option v-for="pkg in packageIds" :key="pkg" :value="pkg">@pome-ui/{{ pkg }}</option>
      </select>
    </label>
    <button type="button" :aria-label="t('复制安装命令') + ' ' + name" :title="t('复制安装命令')" @click="copy">
      <Check v-if="feedback === t('已复制')" :size="16" aria-hidden="true"/>
      <Copy v-else :size="15" aria-hidden="true"/>
    </button>
    <span role="status">{{ feedback }}</span>
  </div>
</template>

<style scoped>
.npm-install {
  display:inline-flex;align-items:center;position:relative;max-width:100%;padding-left:14px;border-radius:13px;
  background:color-mix(in srgb,var(--p-surface) 72%,var(--p-soft));color:var(--p-text);
  box-shadow:inset 0 0 0 1px var(--p-line),0 2px 5px #101c3506;vertical-align:middle;
}
.command {font:13px/1.5 ui-monospace,monospace;white-space:nowrap;user-select:all}
.command span {color:var(--p-link)}
label,button {display:grid;place-items:center;position:relative;height:42px;border-radius:10px;flex:none}
label {width:32px}
select {position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer}
label:focus-within {outline:2px solid var(--p-link)}
button {width:42px}
.command + button {margin-left:8px}
button::before {content:'';position:absolute;left:0;height:16px;border-left:1px solid var(--p-line)}
button:hover,label:hover {color:var(--p-link)}
[role=status]:not(:empty) {position:absolute;right:0;bottom:calc(100% + 5px);padding:4px 10px;background:var(--p-text);color:var(--p-surface);border-radius:8px;font-size:12px;white-space:nowrap}
@media(max-width:480px) {
  .npm-install {padding-left:9px}
  .command {font-size:clamp(10px,3.45vw,13px);letter-spacing:-.02em}
  .command + button {margin-left:4px}
  label {width:27px}
  button {width:36px}
}
</style>
