<script setup lang="ts">
import { computed, defineAsyncComponent, nextTick, onUnmounted, ref } from 'vue'
import { animate, reveal, type MotionHandle } from '@pome-ui/motion'
import { brandGradient, paper, paperFilter, useLightField } from './lightField'
import HomePage from './HomePage.vue'
import HomeExplore from './HomeExplore.vue'

const Settings = defineAsyncComponent(() => import('./Settings.vue'))
const props = defineProps<{ dark: boolean, settings: boolean }>()
const paused = computed(() => !paper.animated)
const wallpaperNode = ref<HTMLDivElement>()
const snapshot = ref<HTMLCanvasElement>()
const capture = useLightField(wallpaperNode, paused, () => props.dark)
const previousFilter = ref('')
let colorChange: MotionHandle | undefined
async function chooseWallpaper(i: number, event: MouseEvent) {
  if (i === paper.wall) return
  const button = event.currentTarget as HTMLElement
  const origin = button.getBoundingClientRect()
  if (!event.detail || paused.value || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    colorChange?.cancel()
    previousFilter.value = ''
    paper.wall = i
    return
  }
  previousFilter.value = paperFilter.value
  paper.wall = i
  await nextTick()
  const layer = wallpaperNode.value
  if (!layer || !snapshot.value) return
  // Freeze just one frame under the expanding color reveal.
  capture(snapshot.value)
  const bounds = layer.getBoundingClientRect()
  const change = reveal(layer, {
    x: origin.left + origin.width / 2 - bounds.left,
    y: origin.top + origin.height / 2 - bounds.top,
    duration: 520,
  })
  colorChange = change
  animate(button, 'pulse', { duration: 240 })
  await change.finished
  if (change === colorChange) previousFilter.value = ''
}

onUnmounted(() => colorChange?.cancel())
</script>

<template>
  <main class="home" :style="{ '--pome-blue': brandGradient }">
    <section class="ambient" :class="{hero:!settings}" :aria-labelledby="settings ? undefined : 'home-title'">
      <div class="scenery light-field" :class="{ 'dark-field': dark }" aria-hidden="true">
        <canvas v-if="previousFilter" ref="snapshot" class="previous-wallpaper" :style="{ filter: previousFilter }"></canvas>
        <div ref="wallpaperNode" class="wallpaper backdrop" :style="{ filter: paperFilter }"></div>
      </div>
      <Settings v-if="settings" :site-dark="dark" @choose-wallpaper="chooseWallpaper"/>
      <HomePage v-else @choose-wallpaper="chooseWallpaper"/>
    </section>
    <HomeExplore v-if="!settings"/>
  </main>
</template>

<style scoped>
.ambient {position:relative;isolation:isolate;overflow:hidden;min-height:100svh}
.hero {display:grid;place-items:center;min-height:clamp(694px,100svh,990px);padding:55px 0 62px}
/* Extra headroom covers the parallax offset while the navigation scrolls away. */
.scenery {position:absolute;inset:-28px 0 0;z-index:-2;pointer-events:none}
.wallpaper,.previous-wallpaper {position:absolute;inset:0;width:100%;height:100%;background:var(--aurora)}
.ambient::before {content:'';position:absolute;inset:0;z-index:-1;background:radial-gradient(ellipse 43% 55% at 17% 46%,#ffffffee,#ffffffd6 54%,transparent 95%)}
[data-pome-theme=dark] .ambient::before {background:radial-gradient(ellipse 43% 54% at 17% 46%,#04091ae6,#04091ad9 53%,transparent 98%)}
@media(max-width:950px){
  .hero {padding:clamp(30px,5vh,52px) 0 32px}
  .ambient::before {background:radial-gradient(ellipse 61% 54% at 50% 27%,#fffffffa,#ffffffbc 52%,transparent 95%)}
  [data-pome-theme=dark] .ambient::before {background:radial-gradient(ellipse 61% 54% at 50% 27%,#060923,#060923cf 52%,transparent 95%)}
}
@media(max-width:760px){
  .hero {padding:clamp(30px,5svh,54px) 0 30px;min-height:100svh}
}
@media(max-width:760px) and (max-height:710px){
  .hero {padding:18px 0 22px}
}
</style>
