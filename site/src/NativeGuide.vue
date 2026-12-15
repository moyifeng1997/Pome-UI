<script setup lang="ts">
import { t } from './language'
import { ref } from 'vue'
import { ArrowUpRight, Download } from 'lucide-vue-next'
import { PSegmented } from '@pome-ui/vue'
import Snippet from './Snippet.vue'
import { directory } from './directory'
import { elementsPackage } from './native'

const mode = ref(t('原生 JS'))
const demos = [t('原生 JS'), 'React 19', 'Vue 3']
const routes = ['./native.html', './react.html', './vue.html']
const samples = [
  `<script src="./pome.js"><\/script>
<pome-button>保存</pome-button>
<pome-switch id="notify" label="通知" checked></pome-switch>
<script>
  document.querySelector('#notify').addEventListener('change', event => {
    console.log(event.target.checked)
  })
<\/script>`,
  `import '@pome-ui/elements'
import { useState } from 'react'

export default function App() {
  const [on, setOn] = useState(true)
  return <pome-switch label="通知" checked={on}
    onchange={e => setOn(e.target.checked)} />
}`,
  `<script setup>
import '@pome-ui/elements'
import { ref } from 'vue'
const on = ref(true)
<\/script>

<template>
  <pome-switch label="通知" :checked="on" @change="on = $event.target.checked" />
</template>`,
]
const config = `// vite.config.js
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue({
    template: {
      compilerOptions: { isCustomElement: tag => tag.startsWith('pome-') }
    }
  })]
})`
</script>

<template>
  <p>{{ directory.length }} {{ t('个 Web Components 共用一份原生 JavaScript 和内置样式。选择使用环境，查看对应的接入方式。') }}</p>
  <div class="native-modes">
    <PSegmented v-model="mode" :label="t('接入方式')" :options="demos"/>
    <a class="link" :href="routes[demos.indexOf(mode)]">{{ t('打开运行示例') }} <ArrowUpRight :size="16"/></a>
  </div>
  <template v-if="mode === t('原生 JS')">
    <p>{{ t('下载脚本并与 HTML 文件放在同一目录。直接打开 HTML 即可使用。') }}</p>
    <a class="download" href="./pome.js" download><Download :size="17"/>{{ t('下载 pome.js') }}</a>
  </template>
  <template v-else>
    <p>{{ t('将安装包放到项目根目录，安装后在客户端入口导入一次。也可以直接在页面头部加载 pome.js 并省略包导入。') }}</p>
    <a class="download" :href="'./' + elementsPackage" download><Download :size="17"/>{{ t('下载原生组件包') }}</a>
    <Snippet :code="'npm install ./' + elementsPackage"/>
    <template v-if="mode === 'Vue 3'">
      <p>{{ t('使用 Vite 编译 Vue 模板时，在现有插件配置中声明自定义元素。') }}</p>
      <Snippet :code="config"/>
    </template>
  </template>
  <Snippet :key="mode" :code="samples[demos.indexOf(mode)]"/>
  <p>{{ t('用 checked 读取开关状态，value 读取输入值。数组和对象通过 JavaScript 属性传入，表格选中项从 selection-change 事件的 detail 读取。') }}</p>
</template>

<style scoped>
.native-modes { display:flex; align-items:center; flex-wrap:wrap; gap:16px; justify-content:space-between }
@media(max-width:430px) { .native-modes :deep(.p-segments span) { padding-inline:10px } }
</style>
