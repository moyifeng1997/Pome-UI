# Pome Elements

**简体中文** · [English](https://github.com/moyifeng1997/Pome-UI/blob/main/packages/elements/README.en.md) · [npm](https://www.npmjs.com/package/@pome-ui/elements) · [GitHub](https://github.com/moyifeng1997/Pome-UI) · [MIT 许可证](https://github.com/moyifeng1997/Pome-UI/blob/main/packages/elements/LICENSE)

使用 39 个原生 JavaScript 自定义元素构建表单、响应式布局、导航和数据表格。组件通过 Shadow DOM 封装样式，可用于 HTML、React 19 和 Vue 3。

## 通过 npm 安装

在使用打包工具的项目中安装组件包。样式随组件一起加载。

```sh
npm install @pome-ui/elements
```

在浏览器入口 `main.js` 中引入一次模块即可。使用服务端渲染时，服务器输出标签，浏览器加载模块并注册组件。脚本和模块两种方式任选一种。

```js
import '@pome-ui/elements'
```

## 直接在 HTML 中使用

无需打包工具时，将 `node_modules/@pome-ui/elements/dist/pome.js` 或文档站下载的 `pome.js` 放在 `index.html` 旁。脚本包含样式并注册所有标签。点击开关即可看到状态变化。

```html
<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <title>接收通知</title>
  <script src="./pome.js"></script>
</head>
<body>
  <pome-setting-row heading="接收通知">
    <pome-switch label="接收通知" checked></pome-switch>
  </pome-setting-row>
  <output>已开启</output>
  <script>
    const statusText = document.querySelector('output')
    document.querySelector('pome-switch').addEventListener('change', event => {
      statusText.textContent = event.target.checked ? '已开启' : '已关闭'
    })
  </script>
</body>
</html>
```

HTML 布尔属性只要存在就表示开启。关闭开关时移除 `checked` 属性，或在 JavaScript 中设置 `element.checked = false`。

## React 19

在 `Notifications.jsx` 中用 `checked` 传入状态，通过小写 `onchange` 监听自定义元素发出的事件。

```jsx
import { useState } from 'react'

export default function Notifications() {
  const [on, setOn] = useState(true)
  return (
    <pome-setting-row heading="接收通知">
      <pome-switch label="接收通知" checked={on}
        onchange={event => setOn(event.target.checked)} />
    </pome-setting-row>
  )
}
```

## Vue 3

在 `vite.config.js` 中给已有的 Vue 插件添加 `isCustomElement` 配置，让编译器识别 `pome-` 标签。

```js
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue({
    template: { compilerOptions: { isCustomElement: tag => tag.startsWith('pome-') } }
  })]
})
```

在 `Notifications.vue` 中绑定原生属性和事件。需要 `v-model` 和 Vue 插槽时，可选用 `@pome-ui/vue`。

```vue
<script setup>
import { ref } from 'vue'
const on = ref(true)
</script>

<template>
  <pome-setting-row heading="接收通知">
    <pome-switch label="接收通知" :checked="on" @change="on = $event.target.checked" />
  </pome-setting-row>
</template>
```

## 表格与事件

在加载 `pome.js` 后，给表格的 `columns` 和 `rows` 属性传入数组。每行提供唯一且稳定的 `id`，也可以通过 `row-key` 指定其他字段。

```html
<pome-table label="文件" selectable page-size="10"></pome-table>
<script>
  const table = document.querySelector('pome-table')
  table.columns = [{ key: 'name', title: '文件名', sortable: true }]
  table.rows = [{ id: 1, name: 'Design.pdf' }, { id: 2, name: 'Icons.zip' }]
  table.addEventListener('selection-change', event => console.log(event.detail))
</script>
```

`selection-change`、`sort-change` 和 `page-change` 事件分别通过 `event.detail` 返回选中的行标识数组、排序状态和页码。

## 语言、主题与浏览器支持

在初始化前设置 `<html lang="en">` 启用英文。默认语言为中文，单个组件可以用 `lang="zh-CN"` 或 `lang="en"` 覆盖页面语言。语言设置影响内置文案，应用传入的标签和数据保持原样。

在 `<html>` 上设置 `data-pome-theme="dark"` 启用深色模式。通过 `--p-accent`、`--p-surface` 和 `--p-text` 调整主题色、背景与文字。

使用支持 Custom Elements、Shadow DOM、可构造样式表和 ElementInternals 的现代浏览器。浮层还会使用 Dialog 和 Popover API。文档站的 `/native.html`、`/react.html` 和 `/vue.html` 提供可运行的示例。

## 从源码安装

如需测试本地修改，在 [Pome UI 仓库](https://github.com/moyifeng1997/Pome-UI) 根目录安装依赖并运行 `corepack pnpm build:elements`，再运行 `corepack pnpm --filter @pome-ui/elements pack`。将 `packages/elements/pome-ui-elements-0.4.0.tgz` 复制到目标项目根目录，执行 `npm install ./pome-ui-elements-0.4.0.tgz` 并保留压缩包。

## 开源许可

Pome UI 采用 [MIT 许可证](https://github.com/moyifeng1997/Pome-UI/blob/main/packages/elements/LICENSE)。你可以免费使用、修改、分发和商用，也可以将它集成到闭源产品中。复制或分发软件的全部或重要部分时，请保留版权声明和许可声明。
