<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { ArrowUpRight, Download, Monitor, Smartphone, CodeXml, ArrowRight } from 'lucide-vue-next'
import { t } from './language'
import { exampleCode } from './code'
import Snippet from './Snippet.vue'
import admin from './templates/admin.html?raw'
import discover from './templates/discover.html?raw'
import runtime from '../../packages/elements/dist/pome.js?raw'

const props = defineProps<{ slug?: string }>()
const templates = [
  {
    id:'admin', name:t('管理后台'), html:admin,
    summary:t('切换工作台、订单和客户列表。宽屏可收起侧栏，窄屏通过抽屉打开菜单。'),
    edit:t('替换 orders 数组即可接入订单数据。统计卡片和客户列表会根据订单重新计算。'),
    components:['Sidebar','Drawer','Stack','Grid','SearchInput','Table'],
  },
  {
    id:'discover', name:t('旅行发现'), html:discover,
    summary:t('面向消费者的内容发现页。按分类找路线，打开详情并收藏，手机上使用底部导航。'),
    edit:t('编辑 routes 数组和内嵌 SVG 即可替换内容。收藏保存在当前浏览器中。'),
    components:['Container','Stack','Grid','TabBar','Dialog','Empty'],
  },
]
const active = computed(() => templates.find(item => item.id === props.slug) ?? templates[0])
const mobile = ref(false)
const source = computed(() => exampleCode(active.value.html))
const url = ref('')
// Preview and download the same bytes. Keep the MIT notice in the bundled script.
watch(source, html => {
  const tag = '<script src="./pome.js"><\/script>'
  const offline = html.replace(tag, () => '<script>\n' + runtime.replace(/<\/script/gi, '<\\/script') + '\n<\/script>')
  const previous = url.value
  url.value = URL.createObjectURL(new Blob([offline], {type:'text/html;charset=utf-8'}))
  if (previous) URL.revokeObjectURL(previous)
}, {immediate:true})
onBeforeUnmount(() => URL.revokeObjectURL(url.value))
</script>

<template>
  <section class="templates">
    <div class="title">
      <h1>{{ t('页面模板') }}</h1>
      <a class="link" href="#/layout">{{ t('响应式布局') }} <ArrowRight :size="16"/></a>
    </div>
    <p>{{ t('下载一个 HTML 文件，双击即可使用。已包含 Pome UI、样式和示例数据，无需安装依赖。') }}</p>
    <div class="chooser">
      <div class="options">
        <a v-for="item in templates" :key="item.id" :href="'#/templates/'+item.id"
          :aria-current="active===item?'page':undefined">{{ item.name }}</a>
      </div>
      <div class="tools">
        <button :aria-label="t('手机预览')" :aria-pressed="mobile" class="device"
          :title="mobile?t('恢复宽屏'):t('手机预览')" @click="mobile=!mobile">
          <Monitor v-if="mobile" :size="18"/><Smartphone v-else :size="18"/>
        </button>
        <a :href="url" target="_blank" rel="noopener">{{ t('独立预览') }} <ArrowUpRight :size="16"/></a>
        <a class="save" :href="url" :download="'pome-'+active.id+'.html'"><Download :size="16"/> {{ t('下载模板') }}</a>
      </div>
    </div>
    <div class="stage" :class="{narrow:mobile}">
      <iframe :src="url" :title="active.name" :key="active.id"></iframe>
    </div>
    <div class="notes">
      <div>
        <h2>{{ active.name }}</h2>
        <p>{{ active.summary }}</p>
        <p>{{ active.edit }}</p>
      </div>
      <div class="components">
        <a v-for="name in active.components" :key="name" :href="'#/components/'+name">{{ name }} <ArrowUpRight :size="13"/></a>
      </div>
    </div>
    <details :key="active.id">
      <summary><CodeXml :size="18"/> {{ t('查看页面源码') }}</summary>
      <p>{{ t('复制源码时，将') }} <a class="link" href="./pome.js" download>pome.js</a> {{ t('放在 HTML 文件旁。下载模板已内嵌此脚本。') }}</p>
      <Snippet :code="source" />
    </details>
  </section>
</template>

<style scoped>
.title,.chooser,.options,.tools,.tools a,.components,.components a,summary {display:flex;align-items:center;gap:9px}
.title,.chooser,.notes {justify-content:space-between;flex-wrap:wrap}
.templates p {font-size:15px;line-height:1.7;margin:10px 0 24px}
.options {gap:3px;background:var(--p-soft);border-radius:14px;padding:4px}
.options a {padding:8px 19px;border-radius:11px;font-weight:550;font-size:14px;text-align:center;color:var(--p-muted)}
.options [aria-current] {color:var(--p-text);background:var(--p-raised);box-shadow:var(--p-shadow)}
.tools a,.device {font-size:14px;font-weight:550;justify-content:center;border-radius:13px;background:var(--p-soft);height:41px;padding:0 15px;gap:7px}
.device {display:grid;place-items:center;width:41px;padding:0}
.device[aria-pressed=true] {color:var(--p-link);background:color-mix(in srgb,var(--p-link) 10%,transparent)}
.tools .save {color:white;background:var(--p-accent)}
.stage {margin:17px 0 28px;box-shadow:var(--p-shadow);border-radius:22px;overflow:hidden;background:var(--p-soft)}
iframe {display:block;border:0;width:100%;height:clamp(600px,72svh,750px);margin:auto;background:white}
.narrow {padding:22px 0;background:radial-gradient(var(--p-line) .9px,transparent .9px) 0 0/15px 15px var(--p-soft)}
.narrow iframe {width:390px;max-width:100%;border-radius:22px;box-shadow:var(--p-shadow);height:720px}
.notes {display:flex;gap:15px}
.notes h2 {margin:0}
.notes p {margin:5px 0}
.notes>div:first-child {flex:1 1 460px}
.components {max-width:330px;flex-wrap:wrap;align-content:flex-start}
.components a {font-size:13px;gap:4px;padding:6px 10px;background:var(--p-soft);border-radius:10px}
details {border-top:1px solid var(--p-line);margin-top:22px}
summary {cursor:pointer;padding:18px 0;color:var(--p-link);font-weight:550}
details :deep(pre) {max-height:540px}
@media(max-width:700px) {
  .options,.tools {width:100%}
  .options a,.tools a {flex:1;padding-inline:5px}
  .chooser {gap:12px}
  .templates p {font-size:14px}
}
@media(max-width:480px) {
  .device {display:none}
  .narrow {padding:0}
  .narrow iframe {width:100%}
  .options a,.tools a {font-size:13px}
}
</style>
