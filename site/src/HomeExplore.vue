<script setup lang="ts">
import { t } from './language'
import { onUnmounted, ref } from 'vue'
import { ArrowUpRight, Bell, BellOff, Play, Plus, CodeXml, Download } from 'lucide-vue-next'
import { PDialog, PSwitch } from '@pome-ui/vue'
import { animate, reorder, presets, type MotionHandle } from '@pome-ui/motion'
import { directory } from './directory'
import { vReveal } from './siteMotion'
import HomeWorkspace from './HomeWorkspace.vue'
import workspaceCode from './HomeWorkspace.vue?raw'
import Snippet from './Snippet.vue'
import HomeStarter from './HomeStarter.vue'

const sourceOpen = ref(false)
const repo = 'https://github.com/moyifeng1997/Pome-UI'
const questions = [
  [t('个人项目和商业产品都可以用吗？'), t('可以。Pome UI 采用 MIT 许可证，允许修改、分发和商用。复制或分发全部或重要部分时，请保留版权和许可声明。')],
  [t('不用框架，能直接在 HTML 里用吗？'), t('可以。把 pome.js 放在 HTML 文件旁，加载一次脚本就能使用全部自定义元素。脚本已包含样式。')],
  [t('React 和 Vue 项目怎么接入？'), t('React 19 和 Vue 3 可以安装 @pome-ui/elements，导入一次即可使用自定义元素。Vue 3.5+ 项目需要 v-model 和插槽时，安装 @pome-ui/vue 并引入样式。')],
  [t('能只用动画库吗？'), t('运行 npm install @pome-ui/motion 即可独立使用动画库。普通 HTML 页面也可以直接加载 pome-motion.js。')],
  [t('如何切换语言和主题？'), t('文档站右上角可以切换中英文和明暗主题。在自己的项目中，给 html 设置 lang="en" 启用英文，设置 data-pome-theme="dark" 启用深色模式。')],
]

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
  <div class="below">
    <section aria-labelledby="workspace-heading" v-reveal>
      <div class="heading">
        <div>
          <h2 id="workspace-heading">{{ t('用组件搭建个人工作台') }}</h2>
          <p>{{ t('试着勾选任务、搜索文件，或换个喜欢的主题。') }}</p>
        </div>
        <button class="link" @click="sourceOpen=true"><CodeXml :size="18"/>{{ t('查看示例源码') }}</button>
      </div>
      <HomeWorkspace/>
      <PDialog v-model:open="sourceOpen" class="workspace-source" title="HomeWorkspace.vue"
        :description="t('使用 Vue 3.5、@pome-ui/vue 和 lucide-vue-next。将两张图片放到项目的 public 目录。')">
        <div class="assets">
          <a v-for="asset in ['prism.svg','cover.svg']" :key="asset" :href="'./'+asset" download class="link">
            <Download :size="15"/>{{ asset }}
          </a>
        </div>
        <Snippet :code="workspaceCode"/>
      </PDialog>
    </section>

    <section aria-labelledby="explore-heading" v-reveal>
      <div class="heading">
        <h2 id="explore-heading">{{ t('试试组件、布局与动效') }}</h2>
        <a class="link" href="#/components">{{ t('全部组件') }} <ArrowUpRight :size="17"/></a>
      </div>
      <div class="explore">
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
      </div>
    </section>

    <section aria-labelledby="starter-heading" v-reveal>
      <div class="heading">
        <div>
          <h2 id="starter-heading">{{ t('调好材质，复制代码') }}</h2>
          <p>{{ t('切换玻璃厚度，查看 HTML、React 和 Vue 的实现。') }}</p>
        </div>
        <a class="link" href="#/glass">{{ t('打开材质调试页') }} <ArrowUpRight :size="17"/></a>
      </div>
      <HomeStarter/>
    </section>

    <section class="faq" aria-labelledby="faq-heading">
      <div>
        <h2 id="faq-heading">{{ t('常见问题') }}</h2>
        <a class="link" :href="repo + '/issues'">{{ t('在 GitHub 提问') }} <ArrowUpRight :size="17"/></a>
      </div>
      <div>
        <details v-for="[question,answer] in questions" :key="question">
          <summary>{{ question }} <Plus :size="21" aria-hidden="true"/></summary>
          <p>{{ answer }}</p>
        </details>
      </div>
    </section>
  </div>
  <footer>
    <a href="#/" class="home-logo"><img src="/pome.svg" width="23" height="23" alt="">Pome UI</a>
    <a href="#/guide">{{ t('接入指南') }}</a>
    <a href="#/settings">{{ t('体验设置中心') }}</a>
    <a href="#/changelog">{{ t('版本记录') }}</a>
    <a href="https://www.npmjs.com/org/pome-ui">npm</a>
    <a :href="repo">GitHub</a>
    <a :href="repo + '/blob/main/LICENSE'">{{ t('MIT 许可证') }}</a>
  </footer>
</template>

<style scoped>
.below,footer {width:min(88%,1232px);margin:auto}
.below {display:grid;grid-template-columns:minmax(0,1fr);gap:clamp(70px,8vw,116px);padding:clamp(64px,7vw,100px) 0}
.heading {display:flex;align-items:end;justify-content:space-between;flex-wrap:wrap;gap:14px 24px;margin:0 0 30px}
h2 {font-size:clamp(32px,3.5vw,52px);line-height:1.15;letter-spacing:-.045em;text-wrap:balance}
.heading p,.faq p {line-height:1.7;color:var(--p-muted);text-wrap:pretty}
.heading p {font-size:clamp(16px,1.4vw,19px);margin-top:13px}
.heading .link {padding-bottom:3px}
.assets {display:flex;flex-wrap:wrap;gap:10px 16px}
:global(.p-dialog.workspace-source) {width:min(800px,94vw);padding:clamp(16px,3vw,26px)}
.workspace-source :deep(pre) {max-height:52dvh}
.workspace-source :deep(.snippet) {margin-bottom:0}
.faq {display:grid;grid-template-columns:35% minmax(0,1fr);gap:4%}
.faq .link {margin-top:16px}
details {border-bottom:1px solid var(--p-line)}
details:first-child {border-top:1px solid var(--p-line)}
summary {cursor:pointer;list-style:none;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:22px 0;font-size:clamp(16px,1.4vw,19px);font-weight:550}
summary::-webkit-details-marker {display:none}
summary svg {flex:none;color:var(--p-muted)}
summary:focus-visible {outline:2px solid var(--p-link);outline-offset:3px}
details[open] svg {transform:rotate(45deg)}
.faq p {max-width:68ch;padding:0 24px 22px 0}
@media(prefers-reduced-motion:no-preference){summary svg {transition:transform 180ms var(--p-ease)}}
@media(max-width:870px){
  .below {width:90%;padding:54px 0;gap:64px}
  .heading {margin-bottom:20px}
  .heading p {margin-top:9px}
  .faq {grid-template-columns:1fr;gap:24px}
  h2 {font-size:clamp(26px,5vw,36px)}
  summary {padding:18px 0}
  .home-logo {flex-basis:100%}
}
.explore {display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px}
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
  .explore {grid-template-columns:1fr;gap:32px}
  article a {margin:14px 0 3px}
  footer {gap:14px;font-size:12px;flex-wrap:wrap}
}
</style>
