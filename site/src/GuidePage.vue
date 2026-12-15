<script setup lang="ts">
import { t } from './language'
import { ArrowRight, Download } from 'lucide-vue-next'
import { PBadge } from '@pome-ui/vue'
import { directory, tarball } from './directory'
import NativeGuide from './NativeGuide.vue'
import Snippet from './Snippet.vue'
import switchExample from './examples/Switch.vue?raw'
</script>

<template>
  <article class="article">
    <PBadge>Web Components</PBadge><h1>{{ t('快速开始') }}</h1>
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
    <h2>{{ t('已有 Vue 组件包项目') }}</h2>
    <p>{{ t('Pome UI 提供') }} {{ directory.length }} {{ t('个 Vue 组件，支持 TypeScript 和明暗主题。') }}</p>
    <h2>{{ t('1. 安装组件库') }}</h2>
    <p>{{ t('下载预览版安装包，放到 Vue 项目的 package.json 同级目录，运行以下命令。') }}</p>
    <a class="download" :href="'./'+tarball" download><Download :size="17"/>{{ tarball }}</a>
    <Snippet :code="'npm install ./'+tarball"/>
    <h2>{{ t('2. 引入全局样式') }}</h2>
    <p>{{ t('在项目入口 main.ts 中引入一次样式文件。') }}</p>
    <Snippet code="import '@pome-ui/vue/style.css'"/>
    <h2>{{ t('3. 按需导入') }}</h2>
    <Snippet :code="switchExample"/>
    <h2>{{ t('4. 自定义主题') }}</h2>
    <p>{{ t('在 html 元素设置 data-pome-theme="dark" 启用深色模式。也可以覆盖 CSS 变量修改主色。') }}</p>
    <Snippet code=":root { --p-accent: #6757ed; }"/>
    <a class="link" href="#/components">{{ t('浏览全部组件') }} <ArrowRight :size="16"/></a>
  </article>
</template>
