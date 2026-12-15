# Pome UI

**简体中文** · [English](README.en.md) · [MIT 许可证](./LICENSE)

Pome UI 是一套受 Apple 界面设计启发的 Web 组件库。你可以直接在 HTML、React 19 或 Vue 3 中使用 39 个自定义元素，也可以在 Vue 3.5+ 项目中使用带类型声明的 Vue 组件。独立动画库提供 32 种预设、手势交互和滚动视差。

## 安装

按需选择一个包。React 19 使用 `@pome-ui/elements`。Vue 3.5+ 项目如果需要 `v-model` 和插槽，直接使用 `@pome-ui/vue` 即可。动画和背景特效可以单独安装。

在应用的 `package.json` 所在目录执行所需命令。点击包名查看 npm 上的版本、依赖和安装统计。

| 使用场景 | npm 包 | 安装命令 | 文档 |
| --- | --- | --- | --- |
| HTML、React 19 或 Vue 3 的原生标签 | [@pome-ui/elements](https://www.npmjs.com/package/@pome-ui/elements) | `npm install @pome-ui/elements` | [用法](packages/elements/README.md) |
| Vue 3.5+ 的组件、插槽与双向绑定 | [@pome-ui/vue](https://www.npmjs.com/package/@pome-ui/vue) | `npm install @pome-ui/vue` | [用法](packages/vue/README.md) |
| 独立动画、手势与视差 | [@pome-ui/motion](https://www.npmjs.com/package/@pome-ui/motion) | `npm install @pome-ui/motion` | [用法](packages/motion/README.md) |
| Three.js 液态雾气背景与 Canvas 回退 | [@pome-ui/effects](https://www.npmjs.com/package/@pome-ui/effects) | `npm install @pome-ui/effects` | [用法](packages/effects/README.md) |

## 快速开始

### 原生 JS 和 React 19

在客户端入口导入 `@pome-ui/elements`。组件会自动注册并加载样式。在原生 JS 项目的 `main.js` 中添加一个开关。

```js
import '@pome-ui/elements'

const toggle = document.createElement('pome-switch')
toggle.setAttribute('label', '通知')
toggle.addEventListener('change', () => console.log(toggle.checked))
document.body.append(toggle)
```

在 React 19 项目的 `App.jsx` 中可以直接使用自定义标签。

```jsx
import '@pome-ui/elements'

export default function App() {
  return <pome-switch label="通知" onchange={e => console.log(e.target.checked)} />
}
```

### Vue 3.5+

将以下示例放入 `App.vue`。整个应用只需引入一次样式。

```vue
<script setup>
import { ref } from 'vue'
import { PSwitch } from '@pome-ui/vue'
import '@pome-ui/vue/style.css'

const enabled = ref(true)
</script>

<template>
  <PSwitch v-model="enabled" label="通知" />
</template>
```

### 动画与背景特效

下面的示例同时使用 `@pome-ui/motion` 和 `@pome-ui/effects`。在页面中添加 `<div id="hero" style="height: 60vh"></div>`，然后在客户端入口运行动画。

```js
import { animate } from '@pome-ui/motion'
import { Aurora } from '@pome-ui/effects'

const field = Aurora.mount('#hero', { dark: true })
const intro = animate('#hero', 'fadeIn', { duration: 450 })
```

在页面组件卸载时调用 `intro.cancel()` 和 `field.dispose()`，释放动画、画布和监听器。

## 本地构建与预览

`packages/` 下的四个 npm 包独立构建，`site/` 是私有的文档站工作区。`corepack pnpm build:lib` 只生成各包的 `dist/`。`corepack pnpm build:site` 构建组件库并由官网准备下载文件、生成 `site/dist/`。更新官网无需发布 npm 包。

使用支持 Corepack 的 Node.js 22.12+ 或 24。在仓库根目录运行以下命令。

```sh
corepack pnpm install --frozen-lockfile
corepack pnpm dev
```

打开终端显示的网址，进入 `/#/guide` 查看安装指南，或在 `/#/components` 试用组件。开发命令会先构建四个包。将 `site/public/` 中所需的脚本或安装包复制到你的项目。

例如，将 Vue 安装包复制到目标项目的 `package.json` 旁，在该目录执行 `npm install ./pome-ui-vue-0.6.0.tgz`。请保留压缩包，方便重新安装依赖。

## 中英文切换

文档站右上角的 **EN / 中** 按钮切换语言，浏览器会记住选择。组件默认使用中文。在初始化前设置 `<html lang="en">` 即可启用英文，设置 `lang="zh-CN"` 可切回中文。日历、分页、空状态和无障碍标签会使用对应语言。你传入的文案和数据保持原样。

原生标签与 Vue 组件也可以单独指定语言。

```html
<!-- HTML、React 19 和使用自定义元素的 Vue 3 -->
<pome-calendar lang="en"></pome-calendar>
<!-- @pome-ui/vue -->
<PPagination lang="en" :total="120" />
```

## 原生 JavaScript、React 与 Vue

将构建生成的 `packages/elements/dist/pome.js` 复制到 HTML 文件旁。在页面头部引入一次，样式已包含在脚本中。

```html
<script src="./pome.js"></script>
<pome-button>保存</pome-button>
<pome-switch label="允许通知" checked></pome-switch>
<script>
  document.querySelector('pome-switch').addEventListener('change', event => {
    console.log(event.target.checked)
  })
</script>
```

在使用打包工具的项目中，安装 `@pome-ui/elements` 后，在客户端入口执行一次 `import '@pome-ui/elements'` 即可。原生组件使用现代浏览器的 Custom Elements、Shadow DOM、可构造样式表、ElementInternals、Dialog 和 Popover API。服务端只输出标签，浏览器加载脚本后注册组件。

- 原生示例在 `/native.html`。单独运行时只需本地脚本，示例页的 example.css 为外围布局样式。
- React 19 示例在 `/react.html`，源码见 `site/src/integrations/react.jsx`。用 `checked={on}` 传状态，`onchange={e => setOn(e.target.checked)}` 监听原生事件，数组直接传属性。
- Vue 3 示例在 `/vue.html`，源码见 `site/src/integrations/VueDemo.vue`。通过 `vue({ template: { compilerOptions: { isCustomElement: tag => tag.startsWith('pome-') } } })` 配置 Vite，使用 `:checked="on" @change="on = $event.target.checked"`。
- HTML 布尔属性通过存在与否控制。表格通过 `.columns` 和 `.rows` 设置数组，默认用 id 标识行，可用 row-key 修改。选择、排序、翻页分别派发 selection-change、sort-change、page-change，数据在 event.detail。列的 render(value, row) 可返回文本或 DOM 节点。
- 输入控件支持 name、表单提交和重置。浮层使用 heading，原生对话框可调用 showModal() 和 close()。自定义样式通过继承的 CSS 变量设置，深色模式使用 `<html>` 上的 data-pome-theme="dark"。
- 现有 Vue 组件包的单文件组件和 Reka UI 依赖保持独立。两个入口共享主题样式、布局计算、分页和排序逻辑，原生入口不导入 Vue 包。

## Liquid Glass 材质

在 `/#/glass` 对比五档材质，切换背景、染色、圆角和指针高光，复制原生 HTML、React 19 或 Vue 示例。示例代码只包含容器的配置，背景由使用者提供。

```html
<script src="./pome.js"></script>
<pome-glass material="thin" tint="blue" interactive style="--p-glass-radius: 28px">
  <strong>Liquid Glass</strong>
</pome-glass>
```

| material | 背景模糊 | 适用场景 |
| --- | --- | --- |
| ultra-thin | 5px | 装饰或小面积控件 |
| thin | 13px | 悬浮工具栏 |
| regular | 24px | 默认材质，卡片与导航 |
| thick | 38px | 需要降低背景干扰的面板 |
| opaque | 无 | 实色背景，不显示指针高光 |

`tint` 提供 neutral、blue、violet、rose 和 mint。可用 CSS 变量 `--p-glass-radius` 和 `--p-glass-padding` 设置容器的圆角与内边距。Vue 使用 `PGlass`，原生标签和 React 19 使用 `pome-glass`。卡片继续支持 `glass` 开关，指定 `material` 也会开启材质。Navbar、TabBar 和 Dock 共用相同的材质选项。

效果由背景模糊、渐变边缘与局部高光合成。可选的 `interactive` 只跟随指针，不拦截内部控件的键盘和触摸操作。减弱动态效果时关闭跟随。高对比度、降低透明度或浏览器不支持背景模糊时回退为实色。高透明度材质上的文本应搭配合适的背景，尤其需要检查明暗对比。

## 设置中心与导航组件

打开 `/#/settings` 体验八个组件。偏好保存在当前浏览器的 `pome-settings-v1`，仅影响此示例。按 ⌘ K 或 Ctrl K 打开命令面板，输入“墙纸”“图标大小”等关键词，按方向键选择，回车执行，Esc 关闭。右上角的“更多操作”可编辑资料或恢复默认设置。

| 组件 | 原生 JS 与 React 19 | Vue 组件包 |
|---|---|---|
| Navbar、Sidebar、TabBar、Dock | 传入 `items` 和 `value`，监听 `change` | `v-model` 控制选中值，`#icon="{ item }"` 自定义图标 |
| Dropdown | 传入 `items`，监听 `choose` | `@choose` 返回动作标识 |
| Command | `showModal()` 打开，`close()` 关闭，监听 `choose` 和 `close` | `v-model:open` 控制面板，`@choose` 接收动作 |
| Drawer | `heading` 设置标题，`side` 选 left、right 或 bottom，调用 `showModal()` 和 `close()` | `v-model:open` 和默认插槽 |
| Toast | `show('已保存')` 显示，`duration` 为毫秒，设为 0 可手动关闭 | `v-model:open`、`message` 和 `duration` |

`items` 是对象数组，每项需要唯一的字符串 `value` 和显示文本 `label`。可选 `disabled`、`icon`、`color` 和搜索关键词 `keywords`。原生导航支持 `slot="icon-选项值"` 自定义图标。原生事件通过 `event.detail` 返回选中值。导航、菜单和命令面板支持方向键、Home 和 End。应用负责绑定命令面板的全局快捷键。

```html
<script src="./pome.js"></script>
<pome-sidebar label="设置分类" value="appearance"
  items='[{"value":"appearance","label":"外观"},{"value":"wall","label":"墙纸"}]'>
</pome-sidebar>
<pome-toast></pome-toast>
<script>
  document.querySelector('pome-sidebar').addEventListener('change', event => {
    document.querySelector('pome-toast').show(event.detail === 'wall' ? '已选择墙纸' : '已选择外观')
  })
</script>
```

这八个 Vue 组件封装了同一套原生标签，使用 `@pome-ui/vue` 时无需再导入原生组件包。源码见 `packages/core/application.js` 和 `packages/vue/src/application.ts`。

## Pome Motion 动画库

首页、移动导航、组件筛选和文档切换已接入 Pome Motion。共用的 Vue 指令在 `site/src/siteMotion.ts` 中，动画随视图卸载而清理，系统减弱动态效果开启时跳过播放。

打开 `/#/motion/components` 体验列表重排、侧滑操作、底部抽屉、通知堆叠、图片揭示和数字滚动。

打开 `/#/motion/interactive` 体验 6 个原生交互动效，支持复制示例 JavaScript 或完整 HTML。交互页直接使用浏览器脚本，修改相关源码后运行 `corepack pnpm build:motion` 和 `corepack pnpm --dir site downloads` 刷新预览。

打开 `/#/motion` 从入场、退场、强调和特效四组中选择 32 种预设，调整时长和逐项间隔，复制原生 JS、React 或 Vue 示例。动画库可单独加载。将 `site/public/pome-motion.js` 放到 HTML 文件旁后即可使用。

```html
<script src="./pome-motion.js"></script>
<div class="item">照片</div>
<div class="item">音乐</div>
<script>
  PomeMotion.animate('.item', 'spring', { duration: 700, stagger: 100 })
</script>
```

浏览器独立示例在 `/motion.html`，React 和 Vue 的表格示例分别在 `/react.html`、`/vue.html`。ES 模块、播放控制、自定义关键帧及滚动触发的用法见 [动画包文档](packages/motion/README.md)。

## 本地开发

项目固定使用 pnpm 10.28.2。首页展示可操作的播放器、控制中心和日历。音乐由浏览器本地合成，开关不改变系统设置，背景亮度仅作用于当前页面。使用 ⌘ K 或 Ctrl K 搜索组件。

- `packages/core` 存放两个入口共享的 JavaScript 逻辑与主题样式。
- `packages/elements/src` 存放原生自定义元素和类型声明。运行 `corepack pnpm build:elements` 构建独立脚本。
- `packages/motion/src` 存放动画库与类型声明。运行 `corepack pnpm build:motion` 刷新脚本与模块包。
- `packages/effects/src` 存放可选的液态雾气背景模块。运行 `corepack pnpm build:effects` 构建特效模块。
- `packages/vue/src` 存放原有 Vue 组件与导出入口。
- `site/src/examples` 存放可运行的单文件示例，同时用于文档代码展示。
- `site/src/directory.ts` 维护组件目录，首页搜索复用这份数据。组件文档通过 `site/src/catalog.ts` 加载示例和源码，参数说明在 `site/src/api.ts`。
- `tests` 存放 Vitest 和 Playwright 测试。

## 构建与验证

```sh
corepack pnpm test
corepack pnpm build
corepack pnpm exec playwright install chromium webkit
corepack pnpm test:e2e
```

浏览器测试默认使用 5197 端口，可用环境变量 `POME_PORT` 指定端口。

`build` 执行类型检查、构建组件库、生成安装包并构建站点。各包产物在对应的 `packages/*/dist`，静态站点在 `site/dist`。开发服务通过源码热更新，修改组件后运行 `corepack pnpm build:lib` 和 `corepack pnpm --dir site downloads` 刷新下载包。

## Vue 主题

在 `<html>` 上设置 `data-pome-theme="dark"` 启用深色主题。可通过 CSS 变量 `--p-accent`、`--p-surface`、`--p-text` 等定制外观。

## 响应式布局

在导航栏选择「模板」，可以预览并下载两套独立页面。下载的 HTML 已内嵌 Pome UI、样式和插图，双击即可离线打开。如果选择复制页面源码，请将 `pome.js` 放在 HTML 旁边。

| 页面 | 示例内容 | 替换数据 |
| --- | --- | --- |
| `/#/templates/admin` 管理后台 | 折叠侧栏、移动端抽屉、订单搜索、排序与分页 | 编辑 `orders`，统计卡片与客户列表根据订单生成 |
| `/#/templates/discover` 旅行发现 | 响应式卡片、分类、路线详情、收藏与底部导航 | 编辑 `routes` 与内嵌 SVG，收藏记录保存在当前浏览器 |

模板使用本地示例数据。接入实际业务时，需要自行连接数据接口与身份认证服务。

启动后打开 `/#/layout`，可以调节容器宽度、列数和间距，并复制当前配置。示例中的宽度只控制预览区域，不会固定复制后的页面宽度。

| 需求 | 组件 | 配置 |
| --- | --- | --- |
| 卡片列表或图库 | PGrid | 设置 min-width 自动分栏，或用 columns 固定列数 |
| 表单和比例布局 | PRow、PCol | 用 gutter 控制列间距，用 span、offset 和断点控制跨度及留白 |
| 侧栏与正文 | PSplit | 可用空间小于 sidebar-width、min-content 和 gap 之和时上下排列 |
| 工具栏和纵向分组 | PStack | direction、align、justify、gap 和 wrap |
| 页面主体 | PContainer | 用 max-width 与 padding 控制总宽度和水平留白 |

```vue
<script setup lang="ts">
import { PContainer, PStack, PGrid, PCard, PRow, PCol, PInput } from '@pome-ui/vue'
</script>

<template>
  <PContainer :max-width="1120">
    <PStack :gap="24">
      <PGrid :min-width="240" :gap="16">
        <PCard v-for="title in ['概览', '订单', '访问量']" :key="title">{{ title }}</PCard>
      </PGrid>
      <PRow :gutter="16">
        <PCol :span="24" :sm="12" :md="8">
          <PInput aria-label="姓名" placeholder="姓名" style="width: 100%" />
        </PCol>
        <PCol :span="24" :sm="12" :md="16">
          <PInput aria-label="地址" placeholder="地址" style="width: 100%" />
        </PCol>
      </PRow>
    </PStack>
  </PContainer>
</template>
```

PCol 使用 CSS 容器查询，直接放在 PRow 下。xs、sm、md、lg、xl 分别从行宽 0、480、768、1024、1280px 生效。窄屏设置会沿用到下一个覆盖它的断点。例如 `:sm="{ span: 12, offset: 6 }"` 将半宽列居中，`:md="{ span: 8, offset: 0 }"` 在更宽的行上取消偏移。跨度 0 隐藏该列。尺寸参数传数字表示像素，字符串可使用 rem 等 CSS 单位。

## 数据表格

打开 `/#/components/Table` 体验文件列表，也可以在组件库的「数据」分类中查看分页、搜索框、空状态、骨架屏和统计数值。

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { PSearchInput, PTable, type TableColumn, type TableKey } from '@pome-ui/vue'

type FileRow = { id: number, name: string, size: number }
const rows = ref<FileRow[]>([
  { id: 1, name: '图标资源.zip', size: 36.1 },
  { id: 2, name: '设计规范.pdf', size: 12.5 },
])
const columns: TableColumn<FileRow>[] = [
  { key: 'name', title: '文件名', sortable: true },
  { key: 'size', title: '大小', sortable: true, align: 'right' },
]
const query = ref('')
const selected = ref<TableKey[]>([])
</script>

<template>
  <PSearchInput v-model="query" label="文件搜索" />
  <PTable v-model:selected="selected" :rows :columns :query
    label="文件列表" row-key="id" :page-size="10" :max-height="480" selectable>
    <template #cell-size="{ row }">{{ row.size.toFixed(1) }} MB</template>
  </PTable>
</template>
```

- 使用稳定且唯一的字符串或数字作为行标识。表头全选仅作用于当前页，已选标识会跨页和跨筛选保留。永久删除记录时同步更新 selected。
- 本地模式先按列原始值搜索，再排序和分页。自定义比较器通过列的 compare(a, b) 提供。可用 v-model:sort 和 v-model:page 读取或控制状态。
- 服务端分页时只将当前页记录传给 PTable，省略 query 和 page-size，并关闭本地列排序。由父组件调用接口，使用独立的 PPagination 绑定后端总记录数与页码。在请求期间将 loading 设为 true。

## 开源许可

Pome UI 采用 [MIT 许可证](./LICENSE)。你可以免费使用、修改、分发和商用，也可以将它集成到闭源产品中。复制或分发软件的全部或重要部分时，请保留版权声明和许可声明。

第三方依赖和品牌标识保留各自的许可与权利。项目使用的 [Emil Kowalski 设计工程技能](.agents/skills/emil-design-eng/LICENSE) 保留其原始 MIT 声明。构建文档站时，Vite 将打包依赖的许可信息写入 `site/dist/THIRD-PARTY-LICENSES.md`。
