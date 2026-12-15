<script setup lang="ts">
import { archive } from './npmPackages'
import NpmInstall from './NpmInstall.vue'
import { t } from './language'
import { computed, defineAsyncComponent, onMounted, onUnmounted, ref, watch } from 'vue'
import {
  ArrowUp, ArrowRight, ArrowUpRight, ArrowDown, ArrowLeft, AudioLines, Blend, Download, Expand,
  FlipHorizontal2, FlipVertical2, HeartPulse, Pause, Play, RotateCcw, Vibrate, Shrink,
  ChevronsUp, ChevronsDown, ArrowRightFromLine, ArrowLeftFromLine, Aperture, ScanLine,
  Sun, RotateCw, Orbit, TriangleRight, Waves, BellRing, Heart, MoveHorizontal, ArrowUpFromLine,
  Scan, Minimize2, CircleOff, RollerCoaster,
} from 'lucide-vue-next'
import { PSegmented, PSlider } from '@pome-ui/vue'
import { animate, presets, presetGroups, type MotionHandle, type Preset, type PresetGroup } from '@pome-ui/motion'
import { vMarker } from './siteMotion'
import Snippet from './Snippet.vue'
import MotionDock from './MotionDock.vue'

const props = defineProps<{ section?: string }>()
const interactive = computed(() => props.section === 'interactive' || props.section === 'components')
const MotionInteractions = defineAsyncComponent(() => import('./MotionInteractions.vue'))
watch(interactive, enabled => {
  if (enabled) {
    current?.cancel()
    current = undefined
    status.value = 'idle'
  } else replay()
}, { flush: 'post' })

const labels = {
  fadeIn: [t('淡入'), Blend], rise: [t('上浮'), ArrowUp], slideIn: [t('右滑入'), ArrowRight], zoomIn: [t('缩放'), Expand],
  spring: [t('弹簧'), AudioLines], flipIn: [t('翻转'), FlipHorizontal2], dropIn: [t('下落'), ArrowDown], slideInRight: [t('左滑入'), ArrowLeft],
  fadeOut: [t('淡出'), CircleOff], sink: [t('下沉'), ChevronsDown], slideOut: [t('右滑出'), ArrowRightFromLine], zoomOut: [t('缩小'), Shrink],
  popOut: [t('弹出消失'), Minimize2], flipOut: [t('翻出'), FlipHorizontal2], liftOut: [t('上移'), ChevronsUp], slideOutLeft: [t('左滑出'), ArrowLeftFromLine],
  pulse: [t('脉冲'), HeartPulse], shake: [t('摇动'), Vibrate], bounce: [t('弹跳'), ArrowUpFromLine], swing: [t('摆动'), Waves],
  spin: [t('旋转'), RotateCw], stretch: [t('拉伸'), MoveHorizontal], heartbeat: [t('心跳'), Heart], wiggle: [t('摇铃'), BellRing],
  blurIn: [t('聚焦'), Scan], irisIn: [t('光圈'), Aperture], wipeIn: [t('擦入'), ScanLine], diagonalIn: [t('斜切'), TriangleRight],
  rollIn: [t('滚入'), RollerCoaster], unfoldIn: [t('展开'), FlipVertical2], spiralIn: [t('螺旋'), Orbit], glow: [t('发光'), Sun],
} as const
const categories: Record<string, PresetGroup> = { [t('入场')]: 'enter', [t('退场')]: 'exit', [t('强调')]: 'emphasis', [t('特效')]: 'special' }
const category = ref(t('入场'))
const visible = computed(() => presetGroups[categories[category.value]])
function switchCategory(name: string) {
  category.value = name
  replay(visible.value[0])
}
const preset = ref<Preset>('spring')
const duration = ref(700)
const stagger = ref(100)
const stage = ref<HTMLElement>()
const media = matchMedia('(prefers-reduced-motion: reduce)')
const reduced = ref(media.matches)
const status = ref<'idle' | 'playing' | 'paused'>('idle')
let current: MotionHandle | undefined
function replay(value = preset.value) {
  preset.value = value
  if (!stage.value || reduced.value) return
  const tiles = stage.value.querySelectorAll('.tile')
  const group = animate(tiles, value, {
    duration: duration.value, stagger: stagger.value,
  })
  current = group
  status.value = 'playing'
  group.finished.then(() => {
    if (current !== group) return
    status.value = 'idle'
    // Only the playground restores the icons, never the library consumer's DOM.
    if (presetGroups.exit.includes(value) && !reduced.value) {
      current = animate(tiles, 'fadeIn', { duration: 220, delay: 180 })
    }
  })
}
function toggle() {
  if (status.value === 'playing') {
    current?.pause()
    status.value = 'paused'
  } else {
    current?.play()
    status.value = 'playing'
  }
}
function syncPreference() {
  reduced.value = media.matches
  if (!reduced.value) replay()
}
onMounted(() => {
  media.addEventListener('change', syncPreference)
  replay()
})
onUnmounted(() => {
  media.removeEventListener('change', syncPreference)
  current?.cancel()
  current = undefined
})

const mode = ref(t('原生 JS'))
const demo = computed(() => mode.value === t('原生 JS') ? 'motion' : mode.value.toLowerCase())
const code = computed(() => {
  const args = `'${preset.value}', { duration: ${duration.value}, stagger: ${stagger.value} }`
  if (mode.value === 'React') return `import { useEffect, useRef } from 'react'
import { animate } from '@pome-ui/motion'

export default function List() {
  const list = useRef(null)
  useEffect(() => {
    const group = animate(list.current.children, ${args})
    return group.cancel
  }, [])
  return <div ref={list}><div>照片</div><div>音乐</div><div>天气</div></div>
}`
  if (mode.value === 'Vue') return `<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { animate } from '@pome-ui/motion'

const list = ref(null)
let group
onMounted(() => {
  group = animate(list.value.children, ${args})
})
onUnmounted(() => group?.cancel())
<\/script>

<template>
  <div ref="list"><div>照片</div><div>音乐</div><div>天气</div></div>
</template>`
  return `<script src="./pome-motion.js"><\/script>
<div class="tile">照片</div>
<div class="tile">音乐</div>
<div class="tile">天气</div>
<script>
  PomeMotion.animate('.tile', ${args})
<\/script>`
})
</script>

<template>
  <div class="motion-lab">
    <div class="heading">
      <h1>Pome Motion</h1>
      <a class="download" href="./pome-motion.js" download :aria-label="t('下载 pome-motion.js')"><Download :size="17"/><span>{{ t('下载 pome-motion.js') }}</span></a>
    </div>
    <NpmInstall id="motion"/>
    <div class="motion-tabs">
      <a href="#/motion" :aria-current="!interactive ? 'page' : undefined">{{ t('预设动画') }} <small>{{ presets.length }}</small></a>
      <a href="#/motion/interactive" :aria-current="section === 'interactive' ? 'page' : undefined">{{ t('交互动效') }} <small>6</small></a>
      <a href="#/motion/components" :aria-current="section === 'components' ? 'page' : undefined">{{ t('组件动效') }} <small>6</small></a>
      <i v-marker="section" class="nav-marker" aria-hidden="true"></i>
    </div>
    <MotionInteractions v-if="interactive" :key="section" :components="section === 'components'"/>
    <template v-else>
      <div class="studio">
        <div ref="stage" class="stage">
          <MotionDock/>
          <div class="transport">
            <span v-if="reduced" role="status">{{ t('已按系统设置减弱动态效果') }}</span>
            <template v-else>
              <button @click="replay()"><RotateCcw :size="16"/>{{ t('重播') }}</button>
              <button :disabled="status === 'idle'" @click="toggle">
                <template v-if="status === 'paused'"><Play :size="15" fill="currentColor"/>{{ t('继续') }}</template>
                <template v-else><Pause :size="15" fill="currentColor"/>{{ t('暂停') }}</template>
              </button>
            </template>
          </div>
        </div>
        <section class="motion-panel" :aria-label="t('动画设置')">
          <h2>{{ t('动画预设') }} <small>{{ presets.length }} {{ t('种') }}</small></h2>
          <PSegmented :model-value="category" :label="t('动画分类')" :options="Object.keys(categories)" @update:model-value="switchCategory"/>
          <div class="effects">
            <button v-for="id in visible" :key="id" :aria-pressed="preset === id" @click="replay(id)">
              <component :is="labels[id][1]" :size="21" aria-hidden="true"/>
              {{ labels[id][0] }}
            </button>
          </div>
          <label>{{ t('动画时长') }} <output>{{ duration }} ms</output>
            <PSlider v-model="duration" :label="t('动画时长')" :min="100" :max="2000" :step="50" @change="replay()"/>
          </label>
          <label>{{ t('逐项间隔') }} <output>{{ stagger }} ms</output>
            <PSlider v-model="stagger" :label="t('逐项间隔')" :max="400" :step="10" @change="replay()"/>
          </label>
        </section>
      </div>
      <div class="source-head">
        <h2>{{ t('使用示例') }}</h2>
        <PSegmented v-model="mode" :label="t('示例环境')" :options="[t('原生 JS'), 'React', 'Vue']"/>
        <a class="link" :href="'./' + demo + '.html'">{{ t('独立示例') }} <ArrowUpRight :size="16"/></a>
      </div>
      <div v-if="mode !== t('原生 JS')" class="install">
        <a class="link" download :href="'./' + archive('motion')"><Download :size="15"/>{{ t('下载模块包') }}</a>
      </div>
      <p v-if="presetGroups.exit.includes(preset)" class="exit-note">{{ t('预览会自动淡入图标，方便重播。实际使用时，可在整组退场完成后隐藏或移除元素。取消动画也会结束等待。') }}</p>
      <Snippet :key="mode" :code="code"/>
      <h2>{{ t('播放控制') }}</h2>
      <p>{{ t('animate 接受选择器、单个元素或一组元素。可传入预设名称或自定义关键帧。时间单位为毫秒，结束或取消后恢复元素原有样式。系统开启减弱动态效果时会跳过动画。') }}</p>
      <Snippet code="const group = PomeMotion.animate('.tile', [
  { opacity: 0, translate: '0 16px' },
  { opacity: 1, translate: '0 0' }
], { duration: 450, delay: 100, stagger: 80, easing: 'ease-out' })

// 可调用 group.pause()、group.play()、group.finish() 或 group.cancel()
group.finished.then(() => console.log(t('动画已结束或取消')))"/>
      <h2>{{ t('滚动到视口时播放') }}</h2>
      <p>{{ t('默认只触发一次。传入 once: false 可在每次进入时播放。页面卸载时调用返回的清理函数。') }}</p>
      <Snippet code="const stop = PomeMotion.inView('.tile', 'rise', { stagger: 80, once: false })
// 卸载时调用 stop()"/>
    </template>
  </div>
</template>

<style scoped>
.heading,.source-head,.install,.transport,.transport button {display:flex;align-items:center;gap:16px;flex-wrap:wrap}
.heading {justify-content:space-between;margin-bottom:30px}
.npm-install {margin-bottom:22px}
.motion-tabs {position:relative;display:flex;gap:24px;border-bottom:1px solid var(--p-line);margin-bottom:24px}
.motion-tabs a {display:flex;align-items:center;gap:7px;padding-bottom:12px;font-weight:550;color:var(--p-muted);border-bottom:2px solid transparent}
.motion-tabs small {font-size:12px;background:var(--p-soft);color:inherit;border-radius:14px;padding:1px 7px}
.motion-tabs a[aria-current] {color:var(--p-link)}
.motion-tabs a[aria-current] small {background:color-mix(in srgb,currentColor 10%,transparent)}
.motion-tabs a:hover {color:var(--p-link)}
.studio {display:grid;grid-template-columns:minmax(0,1fr) 358px;gap:24px}
.stage,.motion-panel {border-radius:26px;box-shadow:var(--p-shadow)}
.stage {position:relative;display:grid;place-items:center;isolation:isolate;overflow:hidden;min-height:300px;background:#c6dbff}
.stage::before {content:'';position:absolute;inset:-44% -8% -5%;background:url('/waves.svg') center/100% 100%;z-index:-1;filter:saturate(1.3)}
:global([data-pome-theme=dark] .motion-lab .stage::before) {filter:brightness(.47) saturate(2)}
.transport {position:absolute;bottom:24px;gap:0;background:var(--p-glass);border:1px solid var(--p-rim);border-radius:27px;backdrop-filter:blur(18px);box-shadow:0 4px 16px #11358412}
.transport span,.transport button {padding:12px 19px;font-size:14px;font-weight:550;gap:6px;line-height:18px;border-radius:inherit}
.transport button:disabled {opacity:.48;cursor:default}
.transport button:enabled:hover {background:var(--p-glass)}
.motion-panel {padding:24px;background:var(--p-surface);border:1px solid var(--p-line)}
.motion-panel h2 {display:flex;align-items:center;justify-content:space-between;font-size:17px;margin:0 0 12px}
.motion-panel h2 small {font-size:13px;letter-spacing:0}
.motion-panel :deep(.p-segments) {width:100%;margin-bottom:14px}
.motion-panel :deep(.p-segments span) {padding-inline:4px}
.motion-lab .exit-note {font-size:14px;margin:14px 0}
.effects {display:grid;grid-template-columns:repeat(4,1fr);gap:9px}
.effects button {display:grid;justify-items:center;gap:6px;background:var(--p-soft);border-radius:14px;padding:12px 0 10px;font-size:13px;transition:background .15s,scale .15s}
.effects button:active {scale:.96}
.effects button[aria-pressed=true] {color:white;background:var(--p-accent);box-shadow:var(--p-edge)}
@media (hover:hover) {
  .effects button[aria-pressed=false]:hover {color:var(--p-link)}
}
.motion-panel > label {display:grid;grid-template-columns:1fr auto;row-gap:7px;margin-top:20px;font-size:14px;font-weight:550}
.motion-panel output {color:var(--p-muted);font-variant-numeric:tabular-nums;font-weight:450}
.motion-panel > label input {grid-column:1/-1;width:100%}
.source-head {margin-top:38px}
.source-head h2 {margin:0}
.source-head .link {margin-left:auto}
.install {margin-top:18px}
@media(max-width:880px){
  .studio {grid-template-columns:1fr;gap:16px}
  .stage {min-height:clamp(248px,52vw,350px)}
  .motion-panel {padding:18px}
  .transport {bottom:16px}
  .motion-panel > label {margin-top:14px;row-gap:0}
  .heading {margin-bottom:20px}
  .source-head {margin-top:28px}
}
@media(max-width:540px){
  .source-head :deep(.p-segments) {order:1;width:100%}
  .motion-panel,.stage {border-radius:22px}
  .heading {position:relative}
  .motion-tabs {margin-bottom:16px;gap:clamp(9px,4vw,20px);font-size:clamp(13px,3.7vw,15px)}
  .motion-tabs a {gap:4px}
  .motion-tabs small {padding:1px 5px}
  .motion-tabs:lang(en) {justify-content:space-between;gap:6px}
}
@media(max-width:370px) {
  .motion-tabs:lang(en) small {display:none}
  .heading h1 {padding-right:46px}
  .heading .download span {display:none}
  .heading .download {position:absolute;right:0;top:0;height:40px;width:40px;padding:0;justify-content:center}
}
@media(prefers-reduced-motion:reduce) {
  .effects button,.effects button:active {transition:none;scale:none}
}
</style>
