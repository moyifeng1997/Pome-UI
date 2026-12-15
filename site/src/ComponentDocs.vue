<script setup lang="ts">
import NpmInstall from './NpmInstall.vue'
import { t } from './language'
import { computed, onMounted, ref, watch } from 'vue'
import { ArrowLeft, ArrowRight, CodeXml, Search } from 'lucide-vue-next'
import { PBadge, PGrid, PInput, PSegmented } from '@pome-ui/vue'
import { vGallery } from './siteMotion'
import { layoutEntries, dataEntries, navigationEntries } from './directory'
import { catalog } from './catalog'
import { api } from './api'
import { htmlExample } from './native'
import Snippet from './Snippet.vue'

const props = defineProps<{ name?: string }>()
const current = computed(() => catalog.find(item => item.name === props.name))
const layoutGroup = t('布局')
const navGroup = t('导航')
const groups: Record<string, string[]> = {
  [t('基础')]: ['Button', 'Badge', 'Avatar', 'Kbd', 'Card', 'Glass'],
  [t('表单')]: ['Switch', 'Input', 'Checkbox', 'Slider', 'Segmented', 'Select'],
  [t('数据')]: dataEntries.map(([name]) => name),
  [t('布局')]: layoutEntries.map(([name]) => name),
  [t('展示')]: ['Calendar', 'SettingRow', 'Progress', 'Spinner'],
  [t('导航')]: navigationEntries.map(([name]) => name),
  [t('浮层')]: ['Tooltip', 'Dialog', 'Popover', 'Dropdown', 'Drawer', 'Command', 'Toast'],
}
const category = ref(t('全部'))
const filter = ref('')
const visible = computed(() => catalog.filter(item =>
  (category.value === t('全部') || groups[category.value].includes(item.name))
  && (item.zh + ' ' + item.title + ' P' + item.name).toLowerCase().includes(filter.value.trim().toLowerCase())
))
function clearFilters() {
  filter.value = ''
  category.value = t('全部')
}
const sidebar = ref<HTMLElement>()
const exampleMode = ref(t('Vue 组件包'))

function focusSidebar() {
  const list = sidebar.value
  const active = list?.querySelector<HTMLElement>('.active')
  if (list && active?.offsetHeight) {
    list.scrollTop = active.offsetTop - (list.clientHeight - active.offsetHeight) / 2
  }
}
onMounted(focusSidebar)
watch(current, item => {
  if (!item) clearFilters()
  focusSidebar()
}, { flush: 'post' })
</script>
<template>
  <template v-if="!current">
    <div class="page-head"><h1>{{ t('组件库') }} <PBadge>{{ catalog.length }} {{ t('个组件') }}</PBadge></h1>
      <label class="filter"><Search :size="17" aria-hidden="true"/>
        <PInput v-model="filter" type="search" :aria-label="t('筛选组件')" :placeholder="t('按名称筛选')"/>
      </label>
    </div>
    <div class="gallery-tools">
      <PSegmented v-model="category" :label="t('组件分类')" :options="[t('全部'), ...Object.keys(groups)]" />
      <a href="#/glass" class="link">{{ t('调试玻璃材质') }} <ArrowRight :size="16"/></a>
      <a href="#/layout" class="link">{{ t('试用响应式布局') }} <ArrowRight :size="16"/></a>
    </div>
    <PGrid v-gallery="visible" class="grid" :min-width="304" :gap="22">
      <article v-for="item in visible" :key="item.name" :class="{ 'table-card': item.name === 'Table' }">
        <div class="demo" :class="item.name"><component :is="item.demo"/></div>
        <a :href="'#/components/'+item.name">{{ item.title }} <small v-if="item.name !== item.title">{{ item.name }}</small><CodeXml :size="18"/></a>
      </article>
    </PGrid>
    <p v-if="!visible.length">{{ t('没有匹配的组件。') }}<button class="link" @click="clearFilters">{{ t('清除筛选') }}</button></p>
  </template>
  <div v-else class="detail">
    <aside ref="sidebar">
      <a href="#/components"><ArrowLeft :size="16"/> {{ t('全部组件') }}</a>
      <a v-for="item in catalog" :key="item.name" :href="'#/components/' + item.name" :class="{active:item===current}">{{ item.title }} <small v-if="item.name !== item.title">{{ item.name }}</small></a>
    </aside>
    <section :key="current.name">
      <h1>{{ current.title }} <small>P{{ current.name }}</small></h1>
      <p>{{ current.description }}</p>
      <div class="demo" :class="current.name"><component :is="current.demo"/></div>
      <a v-if="['Glass','Card','Dock','Navbar','TabBar'].includes(current.name)" class="link lab-link" href="#/glass">{{ t('调试玻璃材质') }} <ArrowRight :size="16"/></a>
      <a v-if="groups[layoutGroup].includes(current.name)" class="link lab-link" :href="'#/layout/' + current.name">{{ t('试用响应式布局') }} <ArrowRight :size="16"/></a>
      <a v-if="groups[navGroup].includes(current.name) || ['Command','Dropdown','Drawer','Toast'].includes(current.name)" class="link lab-link" href="#/settings">{{ t('体验设置中心') }} <ArrowRight :size="16"/></a>
      <h2>{{ t('使用示例') }}</h2>
      <PSegmented v-model="exampleMode" :label="t('示例代码')" :options="[t('Vue 组件包'), t('原生 JS')]"/>
      <div class="package-install">
        <NpmInstall :id="exampleMode === t('原生 JS') ? 'elements' : 'vue'"/>
        <span v-if="exampleMode !== t('原生 JS')">import '@pome-ui/vue/style.css'</span>
      </div>
      <Snippet :key="exampleMode" :code="exampleMode === t('原生 JS') ? htmlExample(current.name) : current.source"/>
      <p v-if="exampleMode === t('原生 JS')">{{ t('通过使用指南下载 pome.js，或在 React 和 Vue 中导入原生组件包。') }}<a class="link" href="./native.html">{{ t('查看原生示例') }}</a></p>
      <h2 v-if="exampleMode === t('Vue 组件包')">{{ t('参数与插槽') }}</h2>
      <div v-if="exampleMode === t('Vue 组件包')" class="api">
        <table>
          <thead><tr><th>{{ t('名称') }}</th><th>{{ t('类型') }}</th><th>{{ t('说明') }}</th></tr></thead>
          <tbody>
            <tr v-for="[field,type,usage] in api[current.name]" :key="field">
              <td>{{ t(field) }}</td><td><code>{{ t(type) }}</code></td><td>{{ t(usage) }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <a href="#/guide" class="link">{{ t('查看安装指南') }} <ArrowRight :size="15"/></a>
    </section>
  </div>
</template>

<style scoped>
.package-install {display:flex;align-items:center;flex-wrap:wrap;gap:12px 18px;margin-top:16px}
.package-install span {font:13px/1.6 ui-monospace,monospace;color:var(--p-muted);overflow-wrap:anywhere}
</style>
