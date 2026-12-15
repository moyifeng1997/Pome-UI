<script setup lang="ts">
import { t } from './language'
import { computed, ref } from 'vue'
import { ArrowLeft, Check, Layers, RotateCcw } from 'lucide-vue-next'
import { PGlass, PSegmented, PSlider, PSwitch } from '@pome-ui/vue'
import Snippet from './Snippet.vue'

const materials = [
  [t('超薄'),'ultra-thin','Ultra Thin'],[t('轻薄'),'thin','Thin'],[t('标准'),'regular','Regular'],
  [t('厚实'),'thick','Thick'],[t('实色'),'opaque','Opaque'],
] as const
const tints = [
  [t('原色'),'neutral','#d5dde9'],[t('海蓝'),'blue','#2583ff'],[t('紫藤'),'violet','#a367ff'],
  [t('蔷薇'),'rose','#ff568a'],[t('薄荷'),'mint','#0ace9e'],
] as const
const scenes = [
  [t('流光'),'flow.webp'],[t('午夜'),'flow-night.webp'],[t('日落'),'cover.svg'],[t('花漾'),'blossom.svg'],[t('潮汐'),'tide.svg'],
]
const selected = ref(t('标准'))
const surface = computed(() => materials.find(([name]) => name === selected.value)!)
const tint = ref(0)
const scene = ref(0)
const radius = ref(28)
const interactive = ref(true)
const lit = computed(() => interactive.value && surface.value[1] !== 'opaque')
const language = ref(t('原生 JS'))
const source = computed(() => {
  const attrs = 'material="' + surface.value[1] + '" tint="' + tints[tint.value][1] + '"' + (lit.value ? ' interactive' : '')
  const style = '--p-glass-radius: ' + radius.value + 'px'
  if (language.value === 'Vue') return `<script setup>
import { PGlass } from '@pome-ui/vue'
import '@pome-ui/vue/style.css'
<\/script>

<template>
  <PGlass ${attrs}
    style="${style}">
    <strong>Liquid Glass</strong>
  </PGlass>
</template>`
  if (language.value === 'React 19') return `import '@pome-ui/elements'

export default function Example() {
  return (
    <pome-glass ${attrs}
      style={{ '--p-glass-radius': '${radius.value}px' }}>
      <strong>Liquid Glass</strong>
    </pome-glass>
  )
}`
  return `<script src="./pome.js"><\/script>
<pome-glass ${attrs}
  style="${style}">
  <strong>Liquid Glass</strong>
</pome-glass>`
})
function reset() {
  selected.value = t('标准')
  tint.value = scene.value = 0
  radius.value = 28
  interactive.value = true
}
</script>

<template>
  <div class="lab">
    <a class="link" href="#/components/Glass"><ArrowLeft :size="16"/> {{ t('玻璃容器') }}</a>
    <div class="title">
      <h1>Liquid Glass</h1>
      <button class="link" @click="reset"><RotateCcw :size="15"/> {{ t('重置') }}</button>
    </div>
    <div class="studio">
      <div class="artboard" :style="{backgroundImage:'url(./'+scenes[scene][1]+')'}">
        <PGlass class="pass" :material="surface[1]" :tint="tints[tint][1]" :interactive="lit"
          :style="{'--p-glass-radius':radius+'px'}">
          <div class="brand-line"><img src="/pome.svg?v=2" width="24" height="24" alt="">Pome UI <Layers :size="23"/></div>
          <div class="spec">
            <strong>{{ surface[2] }}</strong>
            <span><template v-if="selected.toLowerCase() !== surface[2].toLowerCase()">{{ selected }} · </template>{{ tints[tint][0] }}</span>
          </div>
        </PGlass>
        <div class="scenes" role="group" :aria-label="t('预览背景')">
          <button v-for="([name,file],i) in scenes" :key="file" :aria-label="name" :title="name"
            :aria-pressed="scene===i" @click="scene=i"><img :src="'./'+file" alt="" width="44" height="32"/></button>
        </div>
      </div>
      <div class="options">
        <div>
          <strong>{{ t('材质') }}</strong>
          <PSegmented v-model="selected" :label="t('材质')" :options="materials.map(([name]) => name)" />
        </div>
        <div>
          <strong>{{ t('染色') }} <span>{{ tints[tint][0] }}</span></strong>
          <div class="tints" role="group" :aria-label="t('染色')">
            <button v-for="([name,,color],i) in tints" :key="name" :title="name" :aria-label="name"
              :aria-pressed="tint===i" :style="{'--swatch':color}" @click="tint=i">
              <Check v-if="tint===i" :size="17" :stroke-width="3"/>
            </button>
          </div>
        </div>
        <div>
          <strong>{{ t('圆角') }} <span>{{ radius }} px</span></strong>
          <PSlider v-model="radius" :label="t('圆角')" :max="48"/>
        </div>
        <div class="toggle">
          <strong>{{ t('跟随指针高光') }}</strong>
          <PSwitch :label="t('跟随指针高光')" :model-value="lit" :disabled="surface[1]==='opaque'" @update:model-value="interactive=$event"/>
        </div>
      </div>
    </div>
    <div class="title">
      <h2>{{ t('材质代码') }}</h2>
      <PSegmented v-model="language" :label="t('代码语言')" :options="[t('原生 JS'),'React 19','Vue']"/>
    </div>
    <Snippet :key="source" :code="source"/>
    <p>{{ t('将容器放在图片或渐变上即可看到模糊效果。系统开启降低透明度或高对比度时会显示实色背景。') }}<a class="link" href="#/guide">{{ t('查看安装指南') }}</a></p>
  </div>
</template>

<style scoped>
.lab {max-width:1080px;margin:auto}
.title,.options strong,.toggle,.brand-line {display:flex;align-items:center;justify-content:space-between;gap:10px}
.title {margin:16px 0 22px;flex-wrap:wrap}
.lab h1 {letter-spacing:-.05em}
.lab h2 {margin:0}
.studio {display:grid;grid-template-columns:minmax(0,1.7fr) minmax(326px,1fr);gap:22px;margin-bottom:36px}
.artboard {display:grid;place-items:center;position:relative;min-height:408px;padding:30px 22px 80px;border-radius:28px;background:var(--p-soft) right bottom/cover;box-shadow:var(--p-edge)}
.pass {width:min(100%,356px);aspect-ratio:1.65;display:flex;flex-direction:column;justify-content:space-between;padding:clamp(18px,3vw,26px)}
.brand-line {justify-content:start;font-weight:650;letter-spacing:-.5px;font-size:18px;gap:6px}
.brand-line svg {margin-left:auto}
.spec {display:grid;gap:3px}
.spec strong {font-size:clamp(29px,4vw,40px);line-height:1.1;letter-spacing:-.05em}
.spec span {font-size:13px;font-weight:550}
.scenes,.tints {display:flex;align-items:center;gap:6px}
.scenes {position:absolute;bottom:18px;border-radius:19px;padding:7px;background:#10183166;backdrop-filter:blur(18px)}
.scenes button {padding:2px;border-radius:12px}
.scenes img {display:block;object-fit:cover;border-radius:10px}
.scenes [aria-pressed=true] {box-shadow:0 0 0 2px white}
.options {display:grid;gap:25px;border-radius:26px;background:var(--p-soft);padding:28px}
.options strong {font-size:14px;font-weight:600;margin-bottom:10px}
.options strong span {font-variant-numeric:tabular-nums;color:var(--p-muted);font-weight:450}
.options .p-segments {width:100%}
.options :deep(.p-segments span) {padding-inline:4px}
.toggle {border-top:1px solid var(--p-line);padding-top:18px}
.toggle strong {margin:0}
.tints button {border-radius:50%;width:42px;height:42px;padding:5px;color:white;display:grid;place-items:center;background:linear-gradient(150deg,#fffa,transparent 68%),var(--swatch);border:5px solid var(--p-soft);box-shadow:var(--p-edge)}
.tints button:first-child {color:#394257}
.tints [aria-pressed=true] {outline:2px solid var(--p-link);outline-offset:-2px}
@media(max-width:830px){
  .studio {grid-template-columns:minmax(0,1fr);gap:14px;margin-bottom:20px}
  .artboard {min-height:290px;padding:24px 20px 82px}
  .options {padding:20px;gap:15px}
  .options strong {margin-bottom:6px}
  .toggle {padding-top:13px}
  .toggle strong {margin:0}
  .title .p-segments {font-size:13px}
}
@media(max-width:420px){
  .lab h1 {font-size:30px}
  .options {padding:15px}
  .options .p-segments {font-size:13px}
  .options:lang(en) .p-segments {font-size:clamp(11px,3.35vw,13px)}
  .options:lang(en) :deep(.p-segments span) {padding-inline:1px}
  .scenes img {width:38px}
  .title .p-segments {width:100%}
}
</style>
