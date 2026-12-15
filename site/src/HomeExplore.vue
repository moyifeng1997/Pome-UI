<script setup lang="ts">
import { t } from './language'
import { onUnmounted, ref } from 'vue'
import { ArrowUpRight, Bell, BellOff, Play } from 'lucide-vue-next'
import { PSwitch } from '@pome-ui/vue'
import { animate, reorder, presets, type MotionHandle } from '@pome-ui/motion'
import { directory } from './directory'

const enabled = ref(true)
const blocks = ref<HTMLElement>()
const waveform = ref<HTMLElement>()
const columns = ref(3)
let layout: MotionHandle | undefined
let playback: MotionHandle | undefined

function rearrange(event: MouseEvent) {
  const panel = blocks.value!
  columns.value = columns.value === 3 ? 2 : 3
  layout = reorder(panel.children, () => {
    panel.style.gridTemplateColumns = 'repeat(' + columns.value + ',1fr)'
  }, {duration: event.detail ? 340 : 0})
}
const heights = [22, 35, 53, 38, 64, 46, 24, 48, 71, 54, 36, 24, 38, 18]
function play() {
  playback = animate(waveform.value!.children, [
    { scale: '1 1' }, { scale: '1 .23' }, { scale: '1 1.3' }, { scale: '1 1' }
  ], { duration: 480, stagger: 25, easing: 'ease-in-out' })
}
onUnmounted(() => {
  layout?.cancel()
  playback?.cancel()
})
</script>

<template>
  <section class="explore" :aria-label="t('探索 Pome UI')">
    <article>
      <div class="sample notice">
        <div class="notification">
          <i><Bell v-if="enabled" :size="18"/><BellOff v-else :size="18"/></i>
          {{ t('消息通知') }}
          <PSwitch v-model="enabled" :label="t('消息通知')"/>
        </div>
      </div>
      <a href="#/components">{{ t('基础组件') }} <ArrowUpRight :size="20"/></a>
      <p>{{ directory.length }} {{ t('个组件，支持明暗主题和键盘操作。') }}</p>
    </article>
    <article>
      <button class="sample layout" @click="rearrange" :aria-label="t('切换到') + (columns === 3 ? t('两') : t('三')) + t('列布局')">
        <span ref="blocks" class="blocks"><i v-for="i in 6" :key="i"/></span>
      </button>
      <a href="#/layout">{{ t('响应式布局') }} <ArrowUpRight :size="20"/></a>
      <p>{{ t('试用自动网格、24 栏栅格和双栏布局。') }}</p>
    </article>
    <article>
      <button class="sample motion" :aria-label="t('播放波形动效')" @click="play">
        <span ref="waveform" class="wave">
          <i v-for="(h,i) in heights" :key="i" :style="{height:h+'px'}"/>
        </span>
        <span class="play"><Play fill="currentColor" :size="14"/></span>
      </button>
      <a href="#/motion">Pome Motion <ArrowUpRight :size="20"/></a>
      <p>{{ t('调整') }} {{ presets.length }} {{ t('种动画预设，体验手势和组件动效。') }}</p>
    </article>
  </section>
  <footer>
    <a href="#/" class="home-logo"><img src="/pome.svg" width="23" height="23" alt="">Pome UI</a>
    <a href="#/glass">{{ t('玻璃材质') }}</a>
    <a href="./pome.js" download>{{ t('下载 pome.js') }}</a>
    <a href="#/changelog">{{ t('版本记录') }}</a>
    <a href="https://github.com/moyifeng1997/Pome-UI/blob/main/LICENSE">{{ t('MIT 许可证') }}</a>
  </footer>
</template>

<style scoped>
.explore,footer {width:min(88%,1232px);margin:auto}
.explore {display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px;padding:80px 0}
.sample {width:100%;height:186px;display:grid;place-items:center;border-radius:24px;position:relative}
.notice {background:linear-gradient(130deg,#e3edff,#c7e5ff)}
.notification {width:min(88%,244px);display:flex;align-items:center;gap:10px;background:var(--p-surface);border-radius:18px;padding:16px;font-weight:550;box-shadow:0 8px 20px #12347814,var(--p-edge)}
.notification i,.play {display:grid;place-items:center;background:var(--p-accent);color:white;width:32px;height:32px;border-radius:10px}
.notification :deep(.p-switch) {margin-left:auto}
.layout {background:linear-gradient(135deg,#ddf8ef,#c6efe9)}
.blocks {width:55%;max-width:190px;height:100px;display:grid;grid-template-columns:repeat(3,1fr);gap:7px}
.blocks i {background:linear-gradient(140deg,#5fdbc8,#14a89f);box-shadow:var(--p-edge);border-radius:9px}
.blocks i:is(:nth-child(2),:nth-child(4),:nth-child(6)) {opacity:.56}
.motion {background:linear-gradient(130deg,#f3edff,#dcd5ff)}
.wave {display:flex;gap:5px;align-items:center}
.wave i {background:linear-gradient(#b06bff,#5b49eb);width:7px;border-radius:6px}
.play {position:absolute;bottom:14px;right:14px;border-radius:50%;color:#614cd2;background:#ffffffb8}
[data-pome-theme=dark] .notice {background:linear-gradient(120deg,#1d2d49,#1c436a)}
[data-pome-theme=dark] .layout {background:linear-gradient(120deg,#162e32,#1c4446)}
[data-pome-theme=dark] .motion {background:linear-gradient(120deg,#292242,#3e3167)}
article a,.home-logo,footer {display:flex;align-items:center;gap:8px}
article a {font-size:22px;font-weight:650;letter-spacing:-.6px;margin:20px 0 5px}
article svg {flex-shrink:0}
article p,footer {color:var(--p-muted);line-height:1.7}
footer {border-top:1px solid var(--p-line);padding:26px 0;gap:22px;font-size:14px}
.home-logo {font-weight:650;letter-spacing:-.6px;color:var(--p-text);font-size:18px;margin-right:auto}
a:hover {color:var(--p-link)}
@media(prefers-reduced-motion:no-preference){
  button.sample {transition:transform 160ms var(--p-ease)}
  button.sample:active {transform:scale(.98)}
}
@media(max-width:870px){
  .explore {padding:48px 0;grid-template-columns:1fr;gap:36px}
  article a {margin:14px 0 3px}
  footer {gap:14px;font-size:12px;flex-wrap:wrap}
}
</style>
