# Pome UI for Vue

[简体中文](https://github.com/moyifeng1997/Pome-UI/blob/main/packages/vue/README.md) · **English** · [npm](https://www.npmjs.com/package/@pome-ui/vue) · [GitHub](https://github.com/moyifeng1997/Pome-UI) · [MIT License](https://github.com/moyifeng1997/Pome-UI/blob/main/packages/vue/LICENSE)

Use 39 components for Vue 3.5+ with TypeScript, two-way binding and slots. Import the form controls, responsive layouts, tables, navigation and overlays you need.

## Install from npm

Run the following command in an existing Vue 3.5+ project.

```sh
npm install @pome-ui/vue
```

Load the stylesheet once in `main.ts`. The package brings in Reka UI and registers the custom elements it uses. The Vue components work without a separate `@pome-ui/elements` installation.

```ts
import '@pome-ui/vue/style.css'
```

## First component

Combine a setting row and a switch in `Notifications.vue`. The `v-model` binding keeps `enabled` in sync with the switch.

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { PSettingRow, PSwitch } from '@pome-ui/vue'

const enabled = ref(true)
</script>

<template>
  <PSettingRow title="Receive notifications">
    <PSwitch v-model="enabled" label="Receive notifications" />
  </PSettingRow>
</template>
```

## Responsive layouts

In `Dashboard.vue`, use `PGrid` for automatic columns. For finer control, `PRow` and `PCol` divide a row into 24 units. The inputs below sit side by side when their row reaches 480px.

```vue
<script setup lang="ts">
import { PContainer, PStack, PGrid, PCard, PRow, PCol, PInput } from '@pome-ui/vue'
</script>

<template>
  <PContainer :max-width="1120">
    <PStack :gap="24">
      <PGrid :min-width="240" :gap="16">
        <PCard v-for="title in ['Overview', 'Orders', 'Visits']" :key="title">{{ title }}</PCard>
      </PGrid>
      <PRow :gutter="16">
        <PCol :span="24" :sm="12" :md="8">
          <PInput aria-label="Name" placeholder="Name" style="width: 100%" />
        </PCol>
        <PCol :span="24" :sm="12" :md="16">
          <PInput aria-label="Address" placeholder="Address" style="width: 100%" />
        </PCol>
      </PRow>
    </PStack>
  </PContainer>
</template>
```

The `xs`, `sm`, `md`, `lg` and `xl` breakpoints start at row widths of 0, 480, 768, 1024 and 1280px. Place `PCol` directly inside `PRow`. A span of 0 hides the column.

## Searchable table

In `Files.vue`, pass the search query to `PTable`, bind selected row keys with `v-model:selected` and format file sizes with `#cell-size`.

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { PSearchInput, PTable, type TableColumn, type TableKey } from '@pome-ui/vue'

type FileRow = { id: number, name: string, size: number }
const rows = ref<FileRow[]>([
  { id: 1, name: 'Icons.zip', size: 36.1 },
  { id: 2, name: 'Design guidelines.pdf', size: 12.5 },
])
const columns: TableColumn<FileRow>[] = [
  { key: 'name', title: 'File name', sortable: true },
  { key: 'size', title: 'Size', sortable: true, align: 'right' },
]
const query = ref('')
const selected = ref<TableKey[]>([])
</script>

<template>
  <PSearchInput v-model="query" label="Search files" />
  <PTable v-model:selected="selected" :rows :columns :query
    label="Files" row-key="id" :page-size="10" :max-height="480" selectable>
    <template #cell-size="{ row }">{{ row.size.toFixed(1) }} MB</template>
  </PTable>
</template>
```

Use stable, unique row keys. Select all affects the current page. Selections survive filters and page changes. For server pagination, pass only the current page, omit `query` and `page-size`, disable local sorting and bind a separate `PPagination` to the total and current page.

## Language and themes

Set `<html lang="en">` before mounting to enable English. Chinese is the default. Override the page language on a component with `lang="zh-CN"` or `lang="en"`. This affects built-in text and preserves labels and data from your application.

Set `data-pome-theme="dark"` on `<html>` for dark mode. Customize `--p-accent`, `--p-surface` and `--p-text` for accent, surface and text colors.

Visit `/#/components` on the local docs site for props, slots and examples. Try `/#/layout` and `/#/glass` to tune layouts and glass materials and copy the generated Vue code.

## Install a local build

To test a local change, install the workspace dependencies in the [Pome UI repository](https://github.com/moyifeng1997/Pome-UI) and run `corepack pnpm build:vue` followed by `corepack pnpm --filter @pome-ui/vue pack` at the repository root. Copy `packages/vue/pome-ui-vue-0.6.1.tgz` to your app’s root, run `npm install ./pome-ui-vue-0.6.1.tgz` and keep the archive for future installs.

## License

Pome UI uses the [MIT License](https://github.com/moyifeng1997/Pome-UI/blob/main/packages/vue/LICENSE). You can use, modify, distribute and sell the software, including as part of a closed-source product. Keep the copyright and permission notices in all copies or substantial portions of the software.
