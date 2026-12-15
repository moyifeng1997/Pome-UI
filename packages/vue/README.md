# Pome UI for Vue

**简体中文** · [English](https://github.com/moyifeng1997/Pome-UI/blob/main/packages/vue/README.en.md) · [npm](https://www.npmjs.com/package/@pome-ui/vue) · [GitHub](https://github.com/moyifeng1997/Pome-UI) · [MIT 许可证](https://github.com/moyifeng1997/Pome-UI/blob/main/packages/vue/LICENSE)

适用于 Vue 3.5+ 的 39 个组件，支持 TypeScript、双向绑定与插槽。可按需导入表单控件、响应式布局、数据表格、导航和浮层。

## 通过 npm 安装

在已有的 Vue 3.5+ 项目中运行以下命令。

```sh
npm install @pome-ui/vue
```

在应用入口 `main.ts` 中引入一次样式。组件包会安装 Reka UI 并注册所需的自定义元素，使用 Vue 组件时无需另装 `@pome-ui/elements`。

```ts
import '@pome-ui/vue/style.css'
```

## 第一个组件

在 `Notifications.vue` 中组合设置行和开关。`v-model` 将开关状态同步到 `enabled`。

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { PSettingRow, PSwitch } from '@pome-ui/vue'

const enabled = ref(true)
</script>

<template>
  <PSettingRow title="接收通知">
    <PSwitch v-model="enabled" label="接收通知" />
  </PSettingRow>
</template>
```

## 响应式布局

在 `Dashboard.vue` 中使用 `PGrid` 自动分栏。`PRow` 和 `PCol` 提供 24 栏栅格，断点跟随行宽变化。示例中的输入框在行宽达到 480px 时并排显示。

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

`xs`、`sm`、`md`、`lg`、`xl` 分别从行宽 0、480、768、1024、1280px 生效。`PCol` 应直接放在 `PRow` 下，跨度为 0 时隐藏。

## 可搜索的表格

在 `Files.vue` 中将搜索词传给 `PTable`，用 `v-model:selected` 接收行标识，并通过 `#cell-size` 格式化文件大小。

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

使用稳定且唯一的行标识。表头全选只影响当前页，筛选和翻页会保留选择。使用服务端分页时，只传入当前页记录，省略 `query` 和 `page-size`，关闭列的本地排序，并用独立的 `PPagination` 绑定总条数和页码。

## 语言与主题

在初始化前设置 `<html lang="en">` 启用英文。默认语言为中文，单个组件可以用 `lang="zh-CN"` 或 `lang="en"` 覆盖页面语言。语言设置影响内置文案，应用传入的标签和数据保持原样。

在 `<html>` 上设置 `data-pome-theme="dark"` 启用深色模式。通过 `--p-accent`、`--p-surface` 和 `--p-text` 调整主题色、背景与文字。

在本地文档站打开 `/#/components` 查看组件参数、插槽和示例。打开 `/#/layout` 和 `/#/glass` 调整布局与玻璃材质，复制生成的 Vue 代码。

## 从源码安装

如需测试本地修改，在 [Pome UI 仓库](https://github.com/moyifeng1997/Pome-UI) 根目录安装依赖并运行 `corepack pnpm build:vue`，再运行 `corepack pnpm --filter @pome-ui/vue pack`。将 `packages/vue/pome-ui-vue-0.6.0.tgz` 复制到目标项目根目录，执行 `npm install ./pome-ui-vue-0.6.0.tgz` 并保留压缩包。

## 开源许可

Pome UI 采用 [MIT 许可证](https://github.com/moyifeng1997/Pome-UI/blob/main/packages/vue/LICENSE)。你可以免费使用、修改、分发和商用，也可以将它集成到闭源产品中。复制或分发软件的全部或重要部分时，请保留版权声明和许可声明。
