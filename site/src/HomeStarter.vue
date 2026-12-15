<script setup lang="ts">
import NpmInstall from './NpmInstall.vue'
import { computed, ref } from 'vue'
import { Download, ArrowUpRight } from 'lucide-vue-next'
import { PGlass, PSegmented } from '@pome-ui/vue'
import { t } from './language'
import { archive } from './npmPackages'
import { glassCode } from './glassCode'
import Snippet from './Snippet.vue'

const materials = [t('轻薄'), t('标准'), t('厚实')]
const selection = ref(materials[1])
const material = computed(() => (['thin', 'regular', 'thick'] as const)[materials.indexOf(selection.value)])
const frameworks = ['HTML', 'React 19', 'Vue']
const framework = ref(frameworks[0])
const code = computed(() => glassCode(framework.value, material.value, 'neutral', 28, true))
const packageId = computed(() => framework.value === 'Vue' ? 'vue' : 'elements')
const file = computed(() => framework.value === 'HTML' ? 'pome.js' : archive(packageId.value))
</script>

<template>
  <div class="starter">
    <div class="art">
      <PGlass :material interactive style="--p-glass-radius:28px">
        <strong>Liquid Glass</strong>
      </PGlass>
      <PSegmented v-model="selection" :options="materials" :label="t('预览材质')"/>
    </div>
    <div class="editor" data-pome-theme="dark">
      <PSegmented v-model="framework" :options="frameworks" :label="t('示例框架')"/>
      <NpmInstall v-if="framework !== 'HTML'" :id="packageId"/>
      <Snippet :key="code" :code="code"/>
      <div class="acquire">
        <a :href="'./'+file" download>
          <Download :size="16" aria-hidden="true"/>
          {{ framework === 'HTML' ? t('下载 pome.js') : framework === 'Vue' ? t('下载 Vue 组件包') : t('下载原生组件包') }}
        </a>
        <a href="#/guide">{{ t('安装说明') }} <ArrowUpRight :size="16" aria-hidden="true"/></a>
      </div>
    </div>
  </div>
</template>

<style scoped>
.starter {display:grid;grid-template-columns:repeat(2,minmax(0,1fr));border-radius:30px;overflow:hidden;box-shadow:var(--p-edge)}
.art {position:relative;display:grid;place-items:center;min-height:420px;background:#397a96 url('/tide.svg') center/cover;padding:28px 16px 86px}
.art .p-glass {width:min(82%,320px);display:grid;place-items:center;min-height:138px;font-size:clamp(24px,2.4vw,34px);letter-spacing:-.045em;text-shadow:0 1px 12px var(--p-surface)}
.art .p-segments {position:absolute;bottom:28px;background:var(--p-surface);box-shadow:var(--p-shadow)}
.editor {min-width:0;background:#141c2c;color:#f1f5ff;padding:24px 28px;display:flex;align-items:start;flex-direction:column}
.editor .npm-install {margin-top:16px;--p-link:#9bcaff;--p-surface:#1b293f}
.editor .p-segments {background:#ffffff12;--p-raised:#414e65}
.editor :deep(.p-segments span) {padding-inline:12px}
.editor :deep(.snippet) {margin:0;width:100%;flex:1;display:grid;align-content:center;min-width:0;grid-template-columns:minmax(0,1fr)}
.editor :deep(.snippet button) {top:12px;right:0;min-height:28px}
.editor :deep(pre) {font-size:13px;line-height:1.65;padding:32px 0 18px;border-radius:0;white-space:pre-wrap;overflow-wrap:anywhere}
.acquire {display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;width:100%;border-top:1px solid #ffffff25;padding-top:17px;font-size:14px}
.acquire a {display:inline-flex;align-items:center;gap:6px;color:#bcd8ff}
.acquire a:hover {color:#fff}
@media(min-width:961px) {
  .editor .p-segments + .snippet :deep(button) {top:-33px}
}
@media(max-width:960px){
  .starter {grid-template-columns:1fr}
  .art {min-height:320px;background-position:50% 57%}
  .editor {padding:20px}
  .editor :deep(pre) {padding-top:48px}
}
@media(max-width:520px){
  .starter {border-radius:22px}
  .art {min-height:274px}
  .art .p-glass {min-height:112px}
  .starter :deep(.p-segments span) {padding-inline:8px}
  .editor {padding:16px}
  .editor :deep(pre) {font-size:12px}
  .acquire {font-size:13px}
}
</style>
