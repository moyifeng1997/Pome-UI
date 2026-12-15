<script setup lang="ts">
import { t } from './language'
import { ref } from 'vue'
import { PCard, PSwitch, PSlider, PCalendar, PSettingRow } from '@pome-ui/vue'
import { CalendarDays, Music2, SlidersHorizontal, Heart, SkipBack, SkipForward, Play, Pause, Wifi, WifiOff, Bluetooth, BluetoothOff, Sun, Volume2, VolumeX } from 'lucide-vue-next'
import { vFeedback } from './siteMotion'
import { usePlayer } from './player'

const { track, index, playing, play, pause, elapsed, time, duration, volume, change, seek } = usePlayer()
const liked = ref([false,false,false])
const wifi = ref(true)
const bluetooth = ref(true)
const brightness = defineModel<number>('brightness',{default:100})
const date = ref(new Date())
const strip = ref<HTMLElement>()
const slide = ref(0)
const cards = [
  { name: t('控制中心'), icon: SlidersHorizontal, selector: '.controls' },
  { name: t('音乐播放器'), icon: Music2, selector: '.music' },
  { name: t('日历'), icon: CalendarDays, selector: '.dates' },
]
function scrollToCard(i: number, event: MouseEvent) {
  const card = strip.value?.querySelector<HTMLElement>(cards[i].selector)
  if (card && strip.value) {
    strip.value.scrollTo({
      left: card.offsetLeft - (strip.value.clientWidth - card.offsetWidth) / 2,
      behavior: !event.detail || matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    })
  }
}
function onScroll() {
  if (!strip.value) return
  const { scrollLeft, scrollWidth, clientWidth } = strip.value
  slide.value = Math.round((cards.length - 1) * Math.max(0, Math.min(1, scrollLeft / (scrollWidth - clientWidth || 1))))
}
</script>
<template>
  <section ref="strip" class="widgets" @scroll="onScroll" :aria-label="t('交互组件示例')">
    <PCard glass interactive class="music">
      <div class="now">
        <img v-feedback:flipIn="index" :src="track.cover" alt="" width="260" height="164">
        <div v-feedback:fadeIn="index" aria-live="polite"><strong>{{ track.title }}
            <i v-if="playing" class="equalizer" aria-hidden="true"><i/><i/><i/><i/></i>
          </strong><span>Pome Studio</span></div>
        <button v-feedback:heartbeat="liked[index]" :aria-label="t('收藏')" :aria-pressed="liked[index]" @click="liked[index] = !liked[index]">
          <Heart :size="21" :fill="liked[index] ? '#ff375f' : 'none'" :color="liked[index] ? '#ff375f' : 'currentColor'"/>
        </button>
      </div>
      <PSlider :model-value="elapsed" :label="t('播放进度')" :max="duration" @update:model-value="seek" />
      <div class="times"><span>{{ time(elapsed) }}</span><span>−{{ time(duration - elapsed) }}</span></div>
      <div class="playback">
        <button :aria-label="t('上一首')" @click="change(-1)"><SkipBack :size="22"/></button>
        <button :aria-label="playing ? t('暂停') : t('播放')" @click="playing ? pause() : play()">
          <Pause v-if="playing" :size="29"/><Play v-else :size="29"/>
        </button>
        <button :aria-label="t('下一首')" @click="change(1)"><SkipForward :size="22"/></button>
      </div>
    </PCard>
    <PCard glass interactive class="controls">
      <PSettingRow title="Wi-Fi">
        <template #icon><span v-feedback="wifi" class="option-icon" :class="{off: !wifi}"><Wifi v-if="wifi" /><WifiOff v-else /></span></template>
        <PSwitch v-model="wifi" label="Wi-Fi"/>
      </PSettingRow>
      <PSettingRow :title="t('蓝牙')">
        <template #icon><span v-feedback="bluetooth" class="option-icon" :class="{off: !bluetooth}"><Bluetooth v-if="bluetooth"/><BluetoothOff v-else /></span></template>
        <PSwitch v-model="bluetooth" :label="t('蓝牙')"/>
      </PSettingRow>
      <label><Sun :size="19"/><PSlider v-model="brightness" :min="40" :max="120" :label="t('背景亮度')"/></label>
      <label><Volume2 v-if="volume" :size="19"/><VolumeX v-else :size="19"/><PSlider v-model="volume" :label="t('音量')"/></label>
    </PCard>
    <PCard glass interactive class="dates"><PCalendar v-model="date" /></PCard>
  </section>
  <div class="pages p-glass" data-material="regular" role="group" :aria-label="t('展示卡片')">
    <button v-for="(card,i) in cards" :key="card.name" :aria-label="card.name" :title="card.name"
      :aria-pressed="slide===i" @click="scrollToCard(i, $event)">
      <component :is="card.icon" :size="18" aria-hidden="true"/>
    </button>
  </div>
</template>
<style scoped>
.pages {display:none}
.widgets {display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--widget-gap);align-items:center;position:relative}
.widgets > .p-card {border-radius:30px;--p-glass:#ffffff91;--p-muted:#414e69}
[data-pome-theme=dark] .widgets > .p-card {--p-glass:#111c3a99;--p-muted:#c0cee4}
.widgets .music {grid-column:1;grid-row:1/3;margin-bottom:105px;padding:14px 14px 20px}
.now {display:grid;grid-template-columns:1fr auto;align-items:center;gap:15px 0;margin-bottom:12px}
.now img {width:100%;height:clamp(126px,11.5vw,164px);object-fit:cover;object-position:50% 56%;grid-column:1/-1;border-radius:19px;box-shadow:0 2px 4px #15285612}
.now div {padding-left:8px;min-width:0}
.equalizer {display:inline-flex;height:14px;gap:2px;align-items:center;margin-left:4px;vertical-align:middle}
.equalizer i {height:11px;width:3px;border-radius:3px;background:var(--p-link)}
.equalizer i:nth-child(2) {height:15px;animation-delay:-.3s}
.equalizer i:nth-child(3) {height:8px;animation-delay:-.1s}
.equalizer i:nth-child(4) {height:13px;animation-delay:-.45s}
@keyframes level {from {transform:scaleY(.32)} to {transform:scaleY(1)}}
.now strong {display:block;font-size:20px;letter-spacing:-.65px;line-height:1.3}
.now span {color:var(--p-muted);font-size:13px}
.music button {display:grid;place-items:center;color:inherit;padding:6px;position:relative;border-radius:50%}
.music button::after {content:"";position:absolute;inset:-6px}
.now button {margin-right:4px}
.music .p-slider {--p-accent:var(--p-text);--thumb:10px;height:20px;--bar:4px;--p-track:#64789c52;margin:0 8px;width:calc(100% - 16px)}
.times,.playback {display:flex;align-items:center}
.times {justify-content:space-between;color:var(--p-muted);font-size:11px;line-height:1;font-variant-numeric:tabular-nums;margin:0 8px}
.playback {gap:23px;justify-content:center;margin-top:5px}
.playback svg {fill:currentColor}
.widgets .controls {padding:23px;display:grid;gap:14px}
.controls :deep(.p-setting) {gap:12px}
.controls :deep(.p-setting strong) {font-size:16px;letter-spacing:-.3px}
.option-icon {background:linear-gradient(165deg,#33a5ff,#076afe);border-radius:50%;width:35px;height:35px;display:grid;place-items:center;color:white}
.option-icon.off {background:var(--p-track)}
.option-icon svg {width:20px;stroke-width:2.4}
.controls label {position:relative;display:block}
.controls label svg {pointer-events:none;z-index:1;position:absolute;left:11px;top:9px;color:#455370;stroke-width:2.2}
.controls .p-slider {--bar:37px;min-height:37px;--p-accent:#fffffff2;--p-track:#50699e38;--thumb:0px}
.controls label::before {content:'';position:absolute;inset:0;pointer-events:none;border-radius:20px;box-shadow:inset 0 0 0 1px #2d436512,0 1px 4px #18365b0a}
.controls label:has(input:focus-visible) {border-radius:20px}
.controls .p-setting + label {margin-top:3px}
.widgets .dates {padding:18px 17px;--day:26px}
.dates :deep(.p-calendar header) {margin-bottom:8px}
.dates :deep(.p-days) {grid-template-rows:auto repeat(6,var(--day));row-gap:1px;font-size:13px;font-weight:500}
@media(min-width:951px) and (max-width:1140px) {
  .widgets .controls {padding:18px;gap:12px}
  .widgets .dates {padding:16px 10px;--day:24px}
  .dates :deep(.p-calendar) {min-width:0}
}
@media(max-width:950px) {
  .now {display:flex;gap:12px}
  .now img {width:64px;height:64px;border-radius:14px}
  .now div {flex:1;padding:0}
  .now button {margin:0}
  .music .p-slider {margin:0;width:100%}
  .times {margin:0}
  .playback {margin-top:12px}
}
@media(min-width:761px) and (max-width:950px){
  .widgets {grid-template-columns:repeat(3,minmax(0,1fr));align-items:stretch}
  .widgets .music,.widgets .controls {grid-area:auto;margin:0;padding:16px;display:flex;flex-direction:column;justify-content:center}
  .widgets .controls {gap:10px}
  .widgets .dates {padding:14px 10px;--day:23px}
  .dates :deep(.p-calendar) {min-width:0}
  .now {gap:7px}
  .now img {width:50px;height:50px}
  .now strong {font-size:16px}
  .now span {font-size:12px}
  .playback {gap:14px}
  .equalizer {display:none}
}
@media(max-width:760px){
  .pages {display:flex;grid-column:2;align-items:center;padding:4px;margin-right:clamp(8px,3vw,16px);border-radius:32px}
  .pages button {display:grid;place-items:center;width:clamp(38px,11vw,44px);height:42px;border-radius:50%}
  .pages button[aria-pressed=true] {color:var(--p-link);background:var(--p-raised);box-shadow:var(--p-shadow)}
  .widgets {grid-column:1/-1;min-width:0;display:flex;overflow-x:auto;width:100%;padding:27px max(24px,calc(50% - 146px));gap:16px;scroll-snap-type:x mandatory;scrollbar-width:none}
  .widgets > .p-card {width:min(292px,calc(100vw - 48px));flex-shrink:0;scroll-snap-align:center;padding:23px;margin:0}
  .widgets .controls {order:-1}
  .widgets .dates {padding:16px;--day:24px}
  .controls label svg {top:50%;transform:translateY(-50%)}
}
@media(max-width:760px) and (max-height:710px){
  .widgets {padding-block:18px}
}
@media(hover:hover) and (pointer:fine){.music button:hover {background:var(--p-line)}}
@media(prefers-reduced-motion:no-preference) {
  .music button,.pages button {transition:background-color 150ms,transform 150ms var(--p-ease)}
  .equalizer i {animation:level .5s ease-in-out infinite alternate}
  .music button:active,.pages button:active {transform:scale(.95)}
}
</style>
