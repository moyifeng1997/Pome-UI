<script setup lang="ts">
import NpmInstall from './NpmInstall.vue'
import { t } from './language'
import { paper } from './lightField'
import { ArrowRight, ChevronRight, LayoutGrid, AudioLines, Check, Pause, Play } from 'lucide-vue-next'
import { vHome } from './siteMotion'
import Showcase from './Showcase.vue'

defineEmits<{ chooseWallpaper:[index:number, event:MouseEvent] }>()
const wallpapers = [t('海蓝'),t('紫藤'),t('蔷薇'),t('薄荷')]
</script>

<template>
  <div v-home class="hero-body">
    <div class="intro">
      <a class="release" href="#/motion/components">
        <AudioLines :size="16" aria-hidden="true"/> Pome Motion <span>{{ t('新增组件动效') }}</span><ChevronRight :size="14" aria-hidden="true"/>
      </a>
      <h1 id="home-title"><span class="wordmark">Pome <span>UI</span></span></h1>
      <p>
        {{ t('Apple 风格的 Web 组件库') }}
        <span>{{ t('少写界面代码，快速开发个人项目。') }}</span>
      </p>
      <div class="cta">
        <a class="primary" href="#/guide">{{ t('快速开始') }} <ArrowRight :size="18"/></a>
        <a href="#/components"><LayoutGrid :size="17"/>{{ t('浏览组件') }}</a>
      </div>
      <NpmInstall/>
      <div class="frameworks" role="group" :aria-label="t('运行示例')">
        <a href="./native.html">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect width="24" height="24" rx="4" fill="#f7d62e"/>
            <text x="5" y="20" fill="#171811" font-family="Arial" font-weight="bold" font-size="14">JS</text>
          </svg>{{ t('原生 JS') }}
        </a>
        <a href="./react.html">
          <svg viewBox="-13 -12 26 24" aria-hidden="true" fill="none" stroke="#079dcc" stroke-width="1.35">
            <circle r="2.2" fill="#079dcc" stroke="none"/>
            <ellipse v-for="r in [0,60,120]" :key="r" rx="12" ry="4.5" :transform="'rotate(' + r + ')'"/>
          </svg>React
        </a>
        <a href="./vue.html">
          <svg viewBox="0 0 24 22" aria-hidden="true">
            <path fill="#38b583" d="M0 1h5l7 12L19 1h5L12 22Z"/>
            <path fill="#304961" d="M5 1h4l3 5 3-5h4l-7 12Z"/>
          </svg>Vue
        </a>
      </div>
    </div>
    <div class="showcase">
      <Showcase v-model:brightness="paper.brightness"/>
      <div class="swatches p-glass" data-material="regular" role="group" :aria-label="t('背景设置')">
        <button v-for="(color, i) in wallpapers" :key="color" :aria-pressed="i===paper.wall"
          :title="color" :aria-label="color" @click="$emit('chooseWallpaper', i, $event)">
          <Check v-if="i === paper.wall" :size="16" :stroke-width="3"/>
        </button>
        <button class="field-toggle" :aria-label="t('背景动效')" :aria-pressed="paper.animated"
          :title="!paper.animated ? t('继续背景动效') : t('暂停背景动效')" @click="paper.animated = !paper.animated">
          <Play v-if="!paper.animated" :size="15" fill="currentColor"/>
          <Pause v-else :size="15" fill="currentColor"/>
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.hero-body {margin-top:var(--bar-space)}
.hero-body {width:min(88%,1232px);display:grid;grid-template-columns:1fr minmax(514px,49%);align-items:center;gap:3%}
.intro {display:grid;justify-items:start;position:relative;padding-bottom:12px}
.release,.cta,.cta a,.frameworks,.frameworks a,.swatches {display:flex;align-items:center}
.release {font-weight:600;font-size:13px;color:var(--p-link);gap:8px;border-radius:22px;padding:7px 10px 7px 12px;background:color-mix(in srgb,var(--p-accent) 6%,var(--p-glass));box-shadow:inset 0 0 0 1px #408aff26}
.release span {font-weight:500;color:var(--p-text);font-size:12px;padding-left:10px;border-left:1px solid var(--p-line)}
.intro h1 {font:700 clamp(80px,8.7vw,126px)/1.03 "Helvetica Neue",Arial,sans-serif;letter-spacing:-.06em;margin:24px 0 16px;white-space:nowrap;color:#0b1328;padding-right:.06em}
.wordmark {display:block}
.wordmark span {background:var(--pome-blue);background-clip:text;color:transparent}
[data-pome-theme=dark] .intro h1 {color:var(--p-text)}
.intro p {font-size:clamp(23px,2.05vw,31px);font-weight:500;letter-spacing:-.035em;line-height:1.35;color:color-mix(in srgb,var(--p-text) 72%,var(--p-muted))}
.intro p span {display:block;margin-top:8px;font-size:clamp(15px,1.3vw,18px);font-weight:400;line-height:1.5;letter-spacing:normal;color:var(--p-muted);text-wrap:balance}
.cta {margin:26px 0 18px;gap:14px}
.cta a {height:52px;padding:0 25px;gap:9px;font-size:16px;font-weight:550;border-radius:28px;background:var(--p-surface);box-shadow:0 0 0 1px var(--p-line),0 3px 7px #1427580b}
.cta .primary {color:white;background:linear-gradient(180deg,#127aff,#0666df);box-shadow:inset 0 0 0 1px #0264da88,0 6px 14px #075edd2b}
.frameworks {gap:21px;margin-top:21px}
.frameworks a {position:relative;gap:8px;font-size:14px;color:color-mix(in srgb,var(--p-muted) 75%,var(--p-text));font-weight:550}
.frameworks a::before {content:'';position:absolute;inset:-9px -7px}
.frameworks svg {width:21px;height:21px}
.frameworks a:nth-child(2) svg {width:24px;height:24px}
.showcase {position:relative;--widget-gap:clamp(16px,1.5vw,22px)}
.swatches {position:absolute;left:calc((100% - var(--widget-gap)) / 4);transform:translateX(-50%);top:calc(50% + 145px);gap:7px;
  padding:7px 12px;border-radius:40px}
.swatches button {width:40px;height:40px;position:relative;display:grid;place-items:center;border-radius:50%;color:white}
.swatches button:not(.field-toggle)::before {position:absolute;content:'';inset:5px;border-radius:inherit;background:var(--pome-blue);box-shadow:var(--p-edge)}
.swatches button:nth-child(2)::before {background:linear-gradient(145deg,#ffcbfd,#a276ff 58%,#5848ed)}
.swatches button:nth-child(3)::before {background:linear-gradient(145deg,#ffddd2,#ff7287 57%,#e13785)}
.swatches button:nth-child(4)::before {background:linear-gradient(145deg,#aeffde,#17c4a5 55%,#118dbb)}
.swatches button:not(.field-toggle)[aria-pressed=true]::before {box-shadow:0 0 0 2px var(--p-surface),0 0 0 3.5px var(--p-link)}
.swatches svg {position:relative}
.swatches .field-toggle {color:var(--p-text);width:33px;margin-left:2px}
.field-toggle::after {content:'';position:absolute;left:-2px;height:19px;border-left:1px solid color-mix(in srgb,var(--p-text) 18%,transparent)}
@media(prefers-reduced-motion:reduce) {.swatches .field-toggle {display:none}}
@media(max-width:1140px){
  .hero-body {width:92%;grid-template-columns:1fr 52%}
  .intro h1 {font-size:8.5vw}
  .cta a {padding:0 20px}
}
@media(max-width:950px){
  .swatches {position:relative;left:auto;top:auto;transform:none;width:fit-content;margin:26px auto 0;padding:4px 10px;gap:5px}
  .hero-body {grid-template-columns:1fr;gap:22px;width:100%}
  .intro {justify-items:center;text-align:center;padding:0}
  .frameworks {margin-top:14px}
  .intro h1 {font-size:clamp(64px,11vw,92px);margin:20px 0 10px}
  .cta {margin:18px 0 12px}
  .showcase {width:min(94%,860px);margin:auto}
}
@media(min-width:761px) and (max-width:950px) {
  .intro {grid-template-columns:auto auto;column-gap:14px}
  .intro > * {grid-column:1/-1}
  .intro > .cta {grid-column:1}
  .intro > .npm-install {grid-column:2;align-self:center}
  .frameworks {margin-top:6px}
}
@media(max-width:760px){
  .hero-body {gap:6px}
  .intro h1 {font-size:clamp(62px,18vw,82px);margin:16px 0 8px}
  .intro p {font-size:clamp(19px,5.4vw,24px)}
  .intro p span {margin-top:5px;font-size:14px}
  .cta {margin:18px 0 12px;gap:10px}
  .cta a {height:46px;font-size:14px;padding:0 18px}
  .frameworks {gap:18px}
  .frameworks a {font-size:13px;gap:6px}
  .frameworks svg {width:18px;height:18px}
  .showcase {display:grid;grid-template-columns:1fr auto auto 1fr;align-items:center;width:100%;min-width:0}
  .swatches {grid-column:3;margin:0;gap:0;padding:4px 6px}
  .swatches button {width:clamp(38px,11vw,44px);height:42px}
  .swatches button:not(.field-toggle)::before {inset:50% auto auto 50%;width:28px;height:28px;margin:-14px}
}
@media(max-width:420px) {
  .cta:lang(en) a {padding-inline:clamp(8px,3vw,13px);gap:5px;font-size:13px}
  .intro:lang(en) p {font-size:clamp(17px,5vw,21px)}
}
@media(max-width:350px) {
  .cta:lang(en) svg {display:none}
}
@media(max-width:400px){
  .swatches {padding-inline:4px}
  .swatches button {width:clamp(30px,9.5vw,38px)}
  .swatches button:not(.field-toggle)::before {width:24px;height:24px;margin:-12px}
  .swatches .field-toggle {width:30px;margin-left:4px}
}
@media(max-width:760px) and (max-height:710px){
  .intro h1 {font-size:clamp(54px,15vw,74px);margin:10px 0 6px}
  .cta {margin:15px 0 10px}
  .hero-body {gap:0}
}
@media(hover:hover) and (pointer:fine) {
  .cta a:hover,.release:hover {transform:translateY(-2px)}
  .frameworks a:hover {color:var(--p-link)}
  .swatches button:not(.field-toggle):hover::before {transform:scale(1.08)}
  .primary:hover svg {transform:translateX(3px)}
}
@media(prefers-reduced-motion:no-preference) {
  .cta a,.release,.swatches button:not(.field-toggle)::before,.primary svg {transition:transform 160ms var(--p-ease)}
  .cta a:active,.release:active,.swatches button:not(.field-toggle):active::before {transform:scale(.97)}
}
@media(prefers-reduced-motion:reduce) {
  .cta a,.release,.swatches button:not(.field-toggle)::before,.primary svg {transform:none!important}
}
@media(prefers-reduced-transparency:reduce),(prefers-contrast:more) {
  .swatches,.release {background:var(--p-surface)}
}
@media(forced-colors:active){.intro h1 span {color:CanvasText}}
</style>
