<script setup lang="ts">
import NpmInstall from './NpmInstall.vue'
import { t, isEnglish } from './language'
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-vue-next'
import { PGrid, PRow, PCol, PSplit, PSegmented, PSlider, PSelect, PStack } from '@pome-ui/vue'
import Snippet from './Snippet.vue'

const props = defineProps<{ initial?: string }>()
const modes = [t('自动网格'), t('24 栏栅格'), t('双栏布局')]
const mode = ref(props.initial === 'Split' ? modes[2] : ['Row', 'Col'].includes(props.initial ?? '') ? modes[1] : modes[0])
const grid = computed(() => mode.value === modes[0])
const row = computed(() => mode.value === modes[1])
const frame = ref<HTMLElement>()
const maximum = ref(960)
const chosenWidth = ref<number>()
const width = computed(() => Math.min(chosenWidth.value ?? maximum.value, maximum.value))
const gap = ref(12)
const count = ref(t('自动'))
const columns = computed(() => count.value === t('自动') ? 'auto' : Number(count.value))
const minWidth = 220
const trackCount = computed(() => columns.value === 'auto'
  ? Math.max(1, Math.min(6, Math.floor((width.value + gap.value) / (minWidth + gap.value))))
  : columns.value)
const span = computed(() => width.value >= 768 ? 8 : width.value >= 480 ? 12 : 24)
const summary = computed(() => {
  if (isEnglish && trackCount.value === 1 && grid.value) return '1 column'
  if (isEnglish && row.value && span.value === 24) return '1 column · span 24 tracks'
  if (grid.value) return trackCount.value + t(' 列')
  if (row.value) return (24 / span.value) + t(' 列 · 每列跨 ') + span.value + t(' 栏')
  return width.value >= 660 + gap.value ? t('左右并排') : t('上下排列')
})
const target = computed(() => grid.value ? 'Grid' : row.value ? 'Row' : 'Split')
let observer: ResizeObserver
onMounted(() => {
  observer = new ResizeObserver(([entry]) => { maximum.value = Math.floor(entry.contentRect.width) })
  observer.observe(frame.value!)
})
onUnmounted(() => observer.disconnect())
function reset() {
  chosenWidth.value = undefined
  gap.value = 12
  count.value = t('自动')
}
const code = computed(() => {
  const components = grid.value ? 'PGrid' : row.value ? 'PRow, PCol' : 'PSplit'
  const body = grid.value
    ? `  <PGrid ${columns.value === 'auto' ? ':min-width="220"' : ':columns="' + columns.value + '"'} :gap="${gap.value}">
    <div v-for="i in 6" :key="i" class="cell">{{ i }}</div>
  </PGrid>`
    : row.value
      ? `  <PRow :gutter="${gap.value}">
    <PCol v-for="i in 6" :key="i" :span="24" :sm="12" :md="8">
      <div class="cell">{{ i }}</div>
    </PCol>
  </PRow>`
      : `  <PSplit :sidebar-width="240" :min-content="420" :gap="${gap.value}">
    <template #sidebar><div class="cell">侧栏</div></template>
    <div class="cell">正文</div>
  </PSplit>`
  return `<script setup lang="ts">
import '@pome-ui/vue/style.css'
import { ${components} } from '@pome-ui/vue'
<\/script>

<template>
${body}
</template>

<style scoped>
.cell {
  padding-block: 20px;
  text-align: center;
  border-radius: 12px;
  color: white;
  background: var(--p-accent);
}
</style>`
})
</script>

<template>
  <div class="lab">
    <div class="entry">
      <a href="#/components" class="link"><ArrowLeft :size="16"/> {{ t('全部组件') }}</a>
      <a href="#/templates" class="link">{{ t('页面模板') }} <ArrowRight :size="16"/></a>
    </div>
    <header>
      <h1>{{ t('响应式布局') }}</h1>
      <PSegmented v-model="mode" :label="t('布局模式')" :options="modes" />
    </header>
    <p v-if="grid">{{ t('拖动容器宽度，每列至少 220px，空间不足时自动换行。也可以指定列数。') }}</p>
    <p v-else-if="row">{{ t('按行宽分配 24 栏。默认每列占满整行，达到 480px 时占一半，达到 768px 时占三分之一。') }}</p>
    <p v-else>{{ t('侧栏宽 240px，正文至少保留 420px。两栏和间距放不下时，侧栏自动移到上方。') }}</p>
    <div class="lab-panel">
      <PStack direction="horizontal" align="center" wrap :gap="24" class="toolbar">
        <label>{{ t('容器宽度') }} <output>{{ width }} px</output>
          <PSlider :model-value="width" :label="t('容器宽度')" :min="Math.min(200, maximum)" :max="maximum"
            @update:model-value="chosenWidth = $event" />
        </label>
        <label>{{ t('间距') }} <output>{{ gap }} px</output>
          <PSlider v-model="gap" :label="t('布局间距')" :min="0" :max="32" :step="2"/>
        </label>
        <label v-if="grid" class="count">{{ t('列数') }}
          <PSelect v-model="count" :label="t('列数')" :options="[t('自动'), '1', '2', '3', '4']"/>
        </label>
        <button @click="reset"><RotateCcw :size="15"/> {{ t('重置') }}</button>
      </PStack>
      <div class="stage">
        <div ref="frame" class="frame">
          <div class="preview" :style="{ width: width + 'px' }">
            <div class="ruler">{{ summary }}</div>
            <PGrid v-if="grid" :min-width="minWidth" :columns="columns" :gap="gap">
              <div v-for="i in 6" :key="i" class="cell">{{ i }}</div>
            </PGrid>
            <PRow v-else-if="row" :gutter="gap">
              <PCol v-for="i in 6" :key="i" :span="24" :sm="12" :md="8">
                <div class="cell">{{ i }}</div>
              </PCol>
            </PRow>
            <PSplit v-else :sidebar-width="240" :min-content="420" :gap="gap">
              <template #sidebar><div class="cell">{{ t('侧栏') }}</div></template>
              <div class="cell">{{ t('正文') }}</div>
            </PSplit>
          </div>
        </div>
      </div>
    </div>
    <div class="code-head">
      <h2>{{ t('当前配置') }}</h2>
      <a class="link" :href="'#/components/'+target">P{{ target }} {{ t('文档') }} <ArrowRight :size="15"/></a>
    </div>
    <NpmInstall id="vue"/>
    <Snippet :code="code" />
    <h2>{{ t('用布局搭建完整页面') }}</h2>
    <PGrid :min-width="260" :gap="16">
      <a class="example" href="#/templates/admin">
        <strong>{{ t('管理后台') }} <ArrowRight :size="17"/></strong>
        {{ t('可折叠侧栏、移动抽屉和订单表格') }}
      </a>
      <a class="example" href="#/templates/discover">
        <strong>{{ t('旅行发现') }} <ArrowRight :size="17"/></strong>
        {{ t('自适应卡片、路线详情和底部导航') }}
      </a>
    </PGrid>
  </div>
</template>

<style scoped>
.lab { max-width:1000px; margin:auto }
.entry,.example strong {display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
.example {display:grid;gap:7px;padding:22px;border-radius:18px;background:var(--p-soft);font-size:14px;color:var(--p-muted)}
.example strong {font-size:17px;color:var(--p-link)}
header,.code-head { display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:18px; margin-top:24px }
.lab .code-head h2 { margin:0 }
.lab-panel { border-radius:24px; box-shadow:var(--p-shadow); overflow:hidden }
.toolbar { padding:22px 28px; font-size:14px; font-weight:500 }
.toolbar label { display:grid; grid-template-columns:1fr auto; flex:1 1 150px; gap:5px 10px }
.toolbar input { grid-column:1 / -1 }
.toolbar output { font-variant-numeric:tabular-nums; color:var(--p-muted) }
.toolbar .count,.toolbar button { display:flex; align-items:center; gap:10px; flex:none }
.toolbar button { min-height:40px; color:var(--p-link) }
.stage {
  padding:26px 30px 36px;
  background:radial-gradient(var(--p-line) .8px, transparent .9px) 0 0/14px 14px var(--p-soft);
}
.preview { max-width:100%; margin:auto }
.ruler { display:flex; align-items:center; gap:12px; margin-bottom:18px; font-size:13px; color:var(--p-muted) }
.ruler::before,.ruler::after {
  content:"";
  flex:1;
  height:10px;
  border-inline:1px solid var(--p-track);
  background:linear-gradient(var(--p-track),var(--p-track)) center/100% 1px no-repeat;
}
.cell {
  padding-block:20px;
  text-align:center;
  border-radius:12px;
  color:white;
  background:var(--p-accent);
  font-weight:600;
  box-shadow:var(--p-edge);
}
.p-split .cell { padding-block:58px }
.p-split-side .cell { background:var(--p-raised); color:var(--p-link) }
@media(max-width:760px) {
  header .p-segments { width:100% }
  header :deep(.p-segments span) { padding-inline:4px }
  .toolbar { padding:18px; gap:12px!important; justify-content:space-between }
  .toolbar label { flex-basis:100% }
  .stage { padding:18px }
  .cell,.p-split .cell { padding-block:12px }
}
</style>
