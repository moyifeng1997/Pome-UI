<script setup lang="ts">
import { archive } from './npmPackages'
import { exampleCode } from './code'
import { t } from './language'
import { computed, ref } from 'vue'
import { ListOrdered, GalleryVerticalEnd, PanelBottom, Mail, Eclipse, ChartNoAxesCombined, Box, Check, Droplets, GalleryHorizontalEnd, Layers, Magnet, Minus, RotateCcw } from 'lucide-vue-next'
import { PSegmented } from '@pome-ui/vue'
import Snippet from './Snippet.vue'
import morph from './interactions/morph.html?raw'
import liquidGlass from './interactions/liquidGlass.html?raw'
import magnetic from './interactions/magnetic.html?raw'
import sharedElement from './interactions/sharedElement.html?raw'
import parallax from './interactions/parallax.html?raw'
import tilt from './interactions/tilt.html?raw'

import reorder from './interactions/reorder.html?raw'
import swipe from './interactions/swipe.html?raw'
import sheet from './interactions/sheet.html?raw'
import stack from './interactions/stack.html?raw'
import reveal from './interactions/reveal.html?raw'
import counter from './interactions/counter.html?raw'

const props = defineProps<{ components: boolean }>()
const demos = props.components ? [
  { name: t('列表重排'), id: 'reorder', icon: ListOrdered, color: '#346be6', html: reorder,
    hint: t('按步数排序，再恢复原来的顺序'), detail: t('记录每一行的位置，在回调中同步调整 DOM 顺序。保留原来的节点，列表项会从当前位置移动到新位置。') },
  { name: t('侧滑操作'), id: 'swipe', icon: Mail, color: '#048e82', html: swipe,
    hint: t('左滑或点击消息，切换已读状态'), detail: t('沿横轴拖动消息，松开后吸附到最近的一端。用 onChange 回调控制操作按钮是否可用。') },
  { name: t('底部抽屉'), id: 'swipe · y', icon: PanelBottom, color: '#5784a9', html: sheet,
    hint: t('上拉或点击底栏，查看天气详情'), detail: t('指定把手作为手势区域，沿纵轴移动整张面板。向下拖动、点击把手或按 Esc 收起。') },
  { name: t('通知堆叠'), id: 'reorder · stack', icon: GalleryVerticalEnd, color: '#8355d9', html: stack,
    hint: t('点击展开或收起通知'), detail: t('通过 CSS 设置堆叠和展开两种布局，动画会同时跟踪卡片的尺寸与位置。用 stagger 调整展开间隔。') },
  { name: t('图片揭示'), id: 'reveal', icon: Eclipse, color: '#e57a24', html: reveal,
    hint: t('点击画面任意位置，切换白天与夜晚'), detail: t('从点击坐标向外扩展圆形裁剪区域，直到覆盖最远的角。用键盘激活时从中心开始。') },
  { name: t('数字滚动'), id: 'countTo', icon: ChartNoAxesCombined, color: '#0c85b8', html: counter,
    hint: t('连续点击模拟增长，观察数字变化'), detail: t('从当前显示的数值平滑过渡到新目标。format 支持自定义分隔符和小数位，快速更新时会接着上次的进度滚动。') },
] : [
  { name: t('灵动岛形变'), id: 'morph', icon: Minus, color: '#272832', html: morph,
    hint: t('点击胶囊，展开或收起骑行数据'), detail: t('同步改变容器的尺寸和圆角。内容保持原有比例，连续点击可以从当前位置反向收起。') },
  { name: t('液态玻璃'), id: 'liquidGlass', icon: Droplets, color: '#008ae4', html: liquidGlass,
    hint: t('移动指针或拖动透镜，观察局部放大'), detail: t('透镜采样父容器的单层背景图，叠加随位置变化的高光。将背景尺寸设为 100% 100%，并让透镜居中。') },
  { name: t('磁吸按钮'), id: 'magnetic', icon: Magnet, color: '#e43b64', html: magnetic,
    hint: t('靠近或轻拖按钮，点击切换收藏'), detail: t('指针在父容器内移动时，按钮向指针靠拢。distance 控制每个方向的最大位移，单位为像素。') },
  { name: t('共享元素'), id: 'sharedElement', icon: GalleryHorizontalEnd, color: '#e47918', html: sharedElement,
    hint: t('点击相册卡片，切换封面和缩略图'), detail: t('在回调里同步切换布局，保留同一个封面元素。动画会从旧位置和尺寸过渡到新布局。') },
  { name: t('滚动视差'), id: 'parallax', icon: Layers, color: '#149174', html: parallax,
    hint: t('在画面内上下滚动，观察远山和树林'), detail: t('为每一层指定同一个滚动容器。distance 决定滚到底时该层移动的像素数，负值向上移动。') },
  { name: t('3D 景深'), id: 'tilt', icon: Box, color: '#8152dc', html: tilt,
    hint: t('滑动或移动指针，倾斜太空卡片'), detail: t('卡片随指针旋转，内部不同高度的图层产生景深。用 translateZ 设置每层高度，用 angle 设置最大倾角。') },
]
const active = ref(demos[0])
const revision = ref(0)
const mode = ref('JavaScript')
const head = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<script src="./pome-motion.js"><\/script>
<style>
  * { box-sizing:border-box }
  body { margin:0; width:100vw; height:100dvh; display:grid; place-items:center; overflow:hidden;
    font:15px/1.4 -apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif }
  button { font:inherit; border:none; cursor:pointer; -webkit-tap-highlight-color:transparent }
  :focus-visible { outline:3px solid #0068ec; outline-offset:4px }
  main:focus-visible { outline-offset:-4px }
</style>
`
const html = computed(() => exampleCode(head + '<title>' + active.value.name + '</title>\n</head>\n<body>\n' + active.value.html + '</body>\n</html>'))
const code = computed(() => mode.value === t('完整 HTML') ? html.value :
  active.value.html.split('<script>')[1].split('<\/script>')[0].trim())
</script>

<template>
  <div class="interactions">
    <p class="reduced" role="status">{{ t('已按系统设置减弱动态效果。形变直接切换到最终布局，指针跟随和滚动视差已暂停。') }}</p>
    <div class="playground">
      <div class="screen">
        <iframe :key="active.id + revision" :title="active.name + t('预览')" sandbox="allow-scripts" :srcdoc="html" />
        <div class="caption">
          <span>{{ active.hint }}</span>
          <button :aria-label="t('重置预览')" :title="t('重置预览')" @click="revision++"><RotateCcw :size="16"/></button>
        </div>
      </div>
      <div class="picker" role="group" :aria-label="components ? t('组件动效') : t('交互动效')">
        <button v-for="item in demos" :key="item.id" :aria-pressed="active.id === item.id"
          :aria-label="item.name" @click="active = item">
          <i :style="{backgroundColor:item.color}"><component :is="item.icon" :size="21"/></i>
          <span>{{ item.name }}<small>{{ item.id }}</small></span>
          <Check v-if="active.id === item.id" class="check" :size="18" :stroke-width="2.5"/>
        </button>
      </div>
    </div>
    <div class="source">
      <h2>{{ active.name }}</h2>
      <PSegmented v-model="mode" :label="t('交互动效代码')" :options="['JavaScript',t('完整 HTML')]"/>
    </div>
    <p>{{ active.detail }}</p>
    <Snippet :key="active.id + mode" :code="code"/>
    <p>{{ t('下载页面顶部的 pome-motion.js，与完整 HTML 放在同一目录即可运行。') }}{{ components ? t('侧滑和抽屉支持点击或键盘展开，按 Esc 收起。') : t('玻璃、磁吸与景深支持方向键控制，按 Esc 回到中心。') }}</p>
    <p>{{ t('React 和 Vue 可从') }} <code>@pome-ui/motion</code> {{ t('导入同名函数。在挂载后传入 DOM 引用，卸载时调用返回的清理函数。如果返回的是动画控制器，则调用') }} <code>cancel()</code>。</p>
    <a class="link" download :href="'./' + archive('motion')">{{ t('下载模块包') }}</a>
  </div>
</template>

<style scoped>
.reduced {display:none}
@media(prefers-reduced-motion:reduce){.reduced {display:block}}
.playground {display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:24px}
.screen,.picker {border-radius:26px;overflow:hidden;box-shadow:var(--p-shadow);border:1px solid var(--p-line)}
.screen {display:grid;grid-template-rows:1fr auto}
iframe {border:0;display:block;width:100%;height:100%;min-height:330px}
.caption,.picker button,.source {display:flex;align-items:center;gap:14px}
.caption {font-size:14px;justify-content:space-between;padding:8px 16px 8px 22px;color:var(--p-muted)}
.caption button {border-radius:50%;display:grid;place-items:center;background:var(--p-soft);width:36px;height:36px;flex-shrink:0;color:var(--p-text)}
.picker {padding:12px;display:grid;gap:4px}
.picker button {width:100%;text-align:left;border-radius:15px;padding:12px 14px;font-weight:550}
.picker button:hover {background:var(--p-soft)}
.picker button[aria-pressed=true] {color:var(--p-link);background:color-mix(in srgb,var(--p-accent) 10%,transparent)}
.picker button:focus-visible {outline-offset:-2px}
.picker small {display:block;font:12px ui-monospace,monospace;margin-top:3px}
.picker i {color:white;border-radius:11px;display:grid;place-items:center;width:38px;height:38px;box-shadow:var(--p-edge)}
.check {margin-left:auto}
.source {margin-top:32px;flex-wrap:wrap}
.source h2 {margin:0}
.interactions p {margin:14px 0}
.interactions :deep(pre) {max-height:460px}
@media(max-width:800px) {
  .playground {grid-template-columns:1fr;gap:14px}
  .picker {grid-template-columns:repeat(3,minmax(0,1fr));padding:8px;border-radius:20px}
  .picker button {flex-direction:column;text-align:center;gap:5px;font-size:13px;padding:9px 0}
  .picker small,.check {display:none}
  .picker i {width:32px;height:32px}
  iframe {min-height:0;height:clamp(280px,64vw,365px)}
  .caption {font-size:13px;padding:8px 12px}
  .source :deep(.p-segments span) {padding-inline:8px}
}
</style>
