<script setup lang="ts">
import NpmInstall from './NpmInstall.vue'
import { computed, ref } from 'vue'
import { isEnglish, t } from './language'
import { ArrowRight, Download } from 'lucide-vue-next'
import { PBadge, PSegmented } from '@pome-ui/vue'
import { archive, npmPage, packageIds, versions } from './npmPackages'
import NativeGuide from './NativeGuide.vue'
import Snippet from './Snippet.vue'

const packages = packageIds.map(id => id[0].toUpperCase() + id.slice(1))
const selected = ref(packages[0])
const packageId = computed(() => packageIds[packages.indexOf(selected.value)])
const readme = computed(() => `https://github.com/moyifeng1997/Pome-UI/blob/main/packages/${packageId.value}/${isEnglish ? 'README.en.md' : 'README.md'}`)

const samples = {
  elements: {
    hint: t('在客户端入口 main.js 中导入一次，组件会自动注册并加载样式。React 19 的 JSX 示例见下方。'),
    code: `import '@pome-ui/elements'

const toggle = document.createElement('pome-switch')
toggle.setAttribute('label', '通知')
toggle.addEventListener('change', () => console.log(toggle.checked))
document.body.append(toggle)`
  },
  vue: {
    hint: t('在 Vue 3.5+ 项目的 App.vue 中使用。全局样式只需引入一次，也可以放到 main.ts。'),
    code: `<script setup>
import { ref } from 'vue'
import { PSwitch } from '@pome-ui/vue'
import '@pome-ui/vue/style.css'

const enabled = ref(true)
<\/script>

<template>
  <PSwitch v-model="enabled" label="通知" />
</template>`
  },
  motion: {
    hint: t('在客户端创建按钮，点击时播放动效。Motion 可以单独使用。'),
    code: `import { animate } from '@pome-ui/motion'

const button = document.createElement('button')
button.textContent = '播放'
button.onclick = () => animate(button, 'pulse')
document.body.append(button)`
  },
  effects: {
    hint: t('在客户端创建有高度的容器。Three.js 会随包安装，页面卸载时调用 field.dispose() 释放资源。'),
    code: `import { Aurora } from '@pome-ui/effects'

const host = document.createElement('div')
host.style.cssText = 'height: 60vh; background: #060c21'
document.body.append(host)
const field = Aurora.mount(host, { dark: true })`
  }
}
</script>

<template>
  <article class="article">
    <PBadge>Web Components</PBadge><h1>{{ t('快速开始') }}</h1>
    <section class="npm-guide">
      <h2>{{ t('通过 npm 安装') }}</h2>
      <p>{{ t('React 19 和原生 JS 项目选 Elements，Vue 3.5+ 组件选 Vue。Motion 提供动画，Effects 提供雾气背景。') }}</p>
      <PSegmented v-model="selected" :options="packages" :label="t('选择 npm 包')"/>
      <div class="package-row">
        <NpmInstall :id="packageId"/>
        <a class="link" :href="npmPage(packageId)">npm · v{{ versions[packageId] }} <ArrowRight :size="15"/></a>
      </div>
      <p>{{ samples[packageId].hint }}</p>
      <Snippet :key="packageId" :code="samples[packageId].code"/>
      <a class="link" :href="readme">{{ selected }} · {{ t('查看 GitHub 使用说明') }} <ArrowRight :size="16"/></a>
    </section>
    <h2>{{ t('在 HTML、React 和 Vue 中使用自定义元素') }}</h2>
    <NativeGuide/>
    <h2>{{ t('组件语言') }}</h2>
    <p>{{ t('在页面初始化前设置 <html lang="en"> 或 <html lang="zh-CN">。也可以在组件上设置 lang，覆盖页面语言。日期、分页、空状态和辅助标签会使用对应语言，业务数据与自定义文案保持原样。') }}</p>
    <Snippet code='<pome-calendar lang="en"></pome-calendar>'/>
    <h2>{{ t('使用玻璃材质') }}</h2>
    <p>{{ t('用 PGlass 包裹内容，或给现有卡片指定 material。选择背景和材质后，可以复制对应框架的代码。') }}</p>
    <a class="link" href="#/glass">{{ t('调试玻璃材质') }} <ArrowRight :size="16"/></a>
    <h2>{{ t('为组件添加动画') }}</h2>
    <p>{{ t('Pome Motion 可独立使用，支持原生元素和自定义元素。') }}</p>
    <a class="link" href="#/motion">{{ t('打开动画库') }} <ArrowRight :size="16"/></a>
    <h2>{{ t('下载本地安装包') }}</h2>
    <p>{{ t('也可以下载所需的压缩包，放到 package.json 旁。以 Vue 为例，在项目根目录执行下方命令并保留压缩包。') }}</p>
    <div class="downloads">
      <a v-for="id in packageIds" :key="id" class="download" :href="'./'+archive(id)" download>
        <Download :size="16"/>{{ archive(id) }}
      </a>
    </div>
    <Snippet :code="'npm install ./'+archive('vue')"/>
    <h2>{{ t('自定义主题') }}</h2>
    <p>{{ t('在 html 元素设置 data-pome-theme="dark" 启用深色模式。也可以覆盖 CSS 变量修改主色。') }}</p>
    <Snippet code=":root { --p-accent: #6757ed; }"/>
    <a class="link" href="#/components">{{ t('浏览全部组件') }} <ArrowRight :size="16"/></a>
  </article>
</template>

<style scoped>
.package-row,.downloads {display:flex;align-items:center;flex-wrap:wrap;gap:12px 20px;margin:18px 0}
.downloads .download {font-size:14px;padding-inline:10px;gap:6px}
.npm-guide :deep(pre) {white-space:pre-wrap;overflow-wrap:anywhere}

@media (max-width: 480px) {
  .npm-guide :deep(.p-segments) {width:100%;font-size:13px}
  .npm-guide :deep(.p-segments span) {padding-inline:2px}
}
</style>
