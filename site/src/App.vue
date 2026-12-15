<script setup lang="ts">
import { t, isEnglish } from './language'
import { computed, defineAsyncComponent, onMounted, onUnmounted, ref, watch } from 'vue'
import { ArrowRight, ChevronRight, Search, Moon, Sun, Menu, X } from 'lucide-vue-next'
import { PDialog, PKbd, PInput, PBadge } from '@pome-ui/vue'
import { vFeedback, vMarker, vMenu, vPage } from './siteMotion'
import { directory } from './directory'
import SiteStage from './SiteStage.vue'

const GlassLab = defineAsyncComponent(() => import('./GlassLab.vue'))
const ComponentDocs = defineAsyncComponent(() => import('./ComponentDocs.vue'))
const GuidePage = defineAsyncComponent(() => import('./GuidePage.vue'))
const LayoutLab = defineAsyncComponent(() => import('./LayoutLab.vue'))
const TemplateLab = defineAsyncComponent(() => import('./TemplateLab.vue'))
const MotionLab = defineAsyncComponent(() => import('./MotionLab.vue'))
const nav = [
  { id: '', title: t('首页') }, { id: 'guide', title: t('使用指南') },
  { id: 'components', title: t('组件') }, { id: 'templates', title: t('模板') },
  { id: 'motion', title: t('动画库') }, { id: 'settings', title: t('设置中心') }, { id: 'changelog', title: t('更新日志') },
]
const emit = defineEmits<{ switchLanguage: [] }>()
const languageLabel = isEnglish ? '切换到中文' : 'Switch to English'
const dark = ref(document.documentElement.dataset.pomeTheme === 'dark')
watch(dark, value => {
  const theme = value ? 'dark' : 'light'
  document.documentElement.dataset.pomeTheme = theme
  try { localStorage.setItem('pome-theme', theme) } catch { /* Session only. */ }
})

const menu = ref(false)
const search = ref(false)
const term = ref('')
const path = ref(location.hash.slice(2))
const page = computed(() => path.value.split('/')[0])
const current = computed(() => directory.find(item => item.name === path.value.split('/')[1]))
const matches = computed(() => directory.filter(item => (item.zh + ' ' + item.title + ' P' + item.name).toLowerCase().includes(term.value.trim().toLowerCase())))
function navigate() {
  path.value = location.hash.slice(2)
  menu.value = search.value = false
  term.value = ''
  document.title = (page.value === 'glass' ? t('玻璃材质') : page.value === 'layout' ? t('响应式布局') : current.value?.title || nav.find(n => n.id === page.value)?.title || t('组件库')) + ' · Pome UI'
  window.scrollTo(0,0)
}
function openFirst() {
  if (!matches.value.length) return
  location.hash = "/components/" + matches.value[0].name
  search.value = false
}
function shortcut(e: KeyboardEvent) {
  if (page.value === 'settings') {
    if (e.key === 'Escape') menu.value = false
    return
  }
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    search.value = !search.value
  }
  if (e.key === 'Escape') menu.value = false
}
onMounted(() => {
  navigate()
  window.addEventListener('hashchange', navigate)
  window.addEventListener('keydown', shortcut)
})
onUnmounted(() => {
  window.removeEventListener('hashchange', navigate)
  window.removeEventListener('keydown', shortcut)
})
watch(search, () => { term.value = ''; menu.value = false })
</script>
<template>
  <header class="topbar">
    <div class="bar-inner">
      <a class="brand" href="#/" @click="menu=false"><img src="/pome.svg?v=2" width="33" height="33" alt="">Pome UI</a>
      <nav v-menu="menu" :class="{ visible: menu }">
        <a v-for="n in nav" :key="n.id" :href="'#/' + n.id" :aria-current="(['layout','glass'].includes(page) ? 'components' : page) === n.id ? 'page' : undefined" @click="menu=false">{{ n.title }}</a>
        <i v-marker="page" class="nav-marker" aria-hidden="true"></i>
      </nav>
      <div class="actions">
        <button class="search" :aria-label="t('搜索组件')" @click="search=true"><Search :size="16"/><span>{{ t('搜索组件') }}</span><PKbd>⌘ K</PKbd></button>
        <button class="round language" :aria-label="languageLabel" :title="languageLabel" @click="emit('switchLanguage')">{{ isEnglish ? '中' : 'EN' }}</button>
        <button v-feedback="dark" class="round" :aria-label="dark ? t('切换浅色模式') : t('切换深色模式')" @click="dark = !dark"><Sun v-if="dark"/><Moon v-else/></button>
        <button class="round mobile" :aria-label="t('导航菜单')" :aria-expanded="menu" @click="menu=!menu"><X v-if="menu"/><Menu v-else/></button>
      </div>
    </div>
  </header>
  <SiteStage v-if="!page || page === 'settings'" :dark="dark" :settings="page === 'settings'" />
  <main v-else v-page="path" class="content">
    <ComponentDocs v-if="page === 'components'" :name="path.split('/')[1]" />
    <MotionLab v-else-if="page === 'motion'" :section="path.split('/')[1]" />
    <GlassLab v-else-if="page === 'glass'"/>
    <LayoutLab v-else-if="page === 'layout'" :initial="path.split('/')[1]" />
    <TemplateLab v-else-if="page === 'templates'" :slug="path.split('/')[1]" />
    <GuidePage v-else-if="page === 'guide'" />
    <article v-else-if="page==='changelog'" class="article">
      <h1>{{ t('更新日志') }}</h1>
      <h2>npm <PBadge>@pome-ui</PBadge></h2>
      <p>{{ t('Elements、Vue、Motion 和 Effects 已在 npm 公开发布，可独立安装。') }}</p>
      <a class="link" href="#/guide">{{ t('通过 npm 安装') }} <ArrowRight :size="15"/></a>
      <h2>Elements v0.4.0 · Vue v0.6.0 <PBadge>{{ t('中英文支持') }}</PBadge></h2>
      <p>{{ t('新增站点语言切换，组件内置文案支持中文和英文。') }}</p>
      <h2>Elements v0.3.0 · Vue v0.5.0 <PBadge>Liquid Glass</PBadge></h2>
      <p>{{ t('新增玻璃容器、五档材质、四种染色和可选指针高光。首页卡片、设置窗口与程序坞共用材质样式。') }}</p>
      <a class="link" href="#/glass">{{ t('调试玻璃材质') }} <ArrowRight :size="16"/></a>
      <h2>Elements v0.2.0 · Vue v0.4.0 <PBadge>{{ t('导航与反馈') }}</PBadge></h2>
      <p>{{ t('新增顶部导航、侧边栏、底部导航、程序坞、命令面板、下拉菜单、轻提示和抽屉。') }}</p>
      <a class="link" href="#/settings">{{ t('体验设置中心') }} <ArrowRight :size="16"/></a>
      <h2>Motion v0.4.0 <PBadge>{{ t('组件动效') }}</PBadge></h2>
      <p>{{ t('新增列表重排、侧滑操作、底部抽屉、通知堆叠、图片揭示和数字滚动示例。') }}</p>
      <a class="link" href="#/motion/components">{{ t('试用组件动效') }} <ArrowRight :size="16"/></a>
      <h2>Motion v0.3.0 <PBadge>{{ t('交互动效') }}</PBadge></h2>
      <p>{{ t('新增灵动岛形变、液态玻璃、磁吸按钮、共享元素、滚动视差和 3D 景深。每个示例都可复制完整 HTML。') }}</p>
      <a class="link" href="#/motion/interactive">{{ t('体验交互动效') }} <ArrowRight :size="16"/></a>
      <h2>Motion v0.2.0 <PBadge>{{ t('32 种动画') }}</PBadge></h2>
      <p>{{ t('新增 24 种预设，按入场、退场、强调和特效分类。支持逐项退场、弹跳、光圈、螺旋和聚焦等效果。') }}</p>
      <a class="link" href="#/motion">{{ t('试用动画库') }} <ArrowRight :size="16"/></a>
      <h2>Motion v0.1.0 <PBadge>{{ t('动画库') }}</PBadge></h2>
      <p>{{ t('新增 8 种动画预设，支持错峰播放、自定义关键帧和滚动进入视口时触发。动画自动遵循系统的减弱动态效果设置。') }}</p>
      <h2>Elements v0.1.0 <PBadge>{{ t('原生 JavaScript') }}</PBadge></h2>
      <p>{{ t('新增 30 个自定义元素，可通过同一份脚本在原生 HTML、React 19 和 Vue 3 中使用。') }}</p>
      <a class="link" href="./native.html">{{ t('查看原生示例') }} <ArrowRight :size="16"/></a>
      <h2>Vue v0.3.0 <PBadge>{{ t('数据表格') }}</PBadge></h2>
      <p>{{ t('新增数据表格、分页、搜索框、空状态、骨架屏和统计数值。表格支持本地搜索、排序、跨页选择与自定义单元格。') }}</p>
      <a class="link" href="#/components/Table">{{ t('体验数据表格') }} <ArrowRight :size="16"/></a>
      <h2>v0.2.0 <PBadge>{{ t('响应式布局') }}</PBadge></h2>
      <p>{{ t('新增自适应网格、24 栏栅格行与列、堆叠、双栏布局和居中容器。通过容器宽度调整布局，支持嵌套使用。') }}</p>
      <a class="link" href="#/layout">{{ t('试用响应式布局') }} <ArrowRight :size="16"/></a>
      <h2>v0.1.0 <PBadge>{{ t('首个预览版') }}</PBadge></h2>
      <p>{{ t('新增 18 个基础组件，包含表单控件、日历、设置行和浮层。每个组件均提供可交互的示例与 Vue 源码。') }}</p>
      <p>{{ t('首页加入音乐播放器、控制中心和日历。音乐在本地合成，控制中心的 Wi-Fi 和蓝牙开关仅用于演示。') }}</p>
      <a class="link" href="#/guide">{{ t('查看安装指南') }} <ArrowRight :size="15"/></a>
    </article>
    <a v-else href="#/">{{ t('返回首页') }}</a>
  </main>
  <PDialog v-model:open="search" :title="t('搜索组件')" :description="t('输入组件的中文或英文名称')" class="finder">
    <PInput v-model="term" :aria-label="t('组件名称')" :placeholder="t('搜索组件…')" @keydown.enter="openFirst" />
    <div class="results">
      <a v-for="item in matches" :key="item.name" :href="'#/components/'+item.name" @click="search=false">{{ item.title }} <small v-if="item.name !== item.title">{{ item.name }}</small><ChevronRight :size="16"/></a>
      <p v-if="!matches.length">{{ t('没有匹配的组件') }}</p>
    </div>
  </PDialog>
</template>
