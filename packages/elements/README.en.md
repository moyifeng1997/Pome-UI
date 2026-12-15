# Pome Elements

[简体中文](https://github.com/moyifeng1997/Pome-UI/blob/main/packages/elements/README.md) · **English** · [npm](https://www.npmjs.com/package/@pome-ui/elements) · [GitHub](https://github.com/moyifeng1997/Pome-UI) · [MIT License](https://github.com/moyifeng1997/Pome-UI/blob/main/packages/elements/LICENSE)

Build forms, responsive layouts, navigation and tables with 39 JavaScript custom elements. The components encapsulate their styles in Shadow DOM and work in HTML, React 19 and Vue 3.

## Install from npm

Install the package in your bundled app. The components include their styles.

```sh
npm install @pome-ui/elements
```

Import the module once in the client entry point, such as `main.js`. For server rendering, output the tags on the server and register them in the browser. Choose either the browser script or the module.

```js
import '@pome-ui/elements'
```

## Use a browser script

For a plain HTML page, place `pome.js` next to `index.html`. Copy it from `node_modules/@pome-ui/elements/dist/` or download it from the docs site. The script includes the styles and registers all tags. Toggle the switch to see the status change.

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Receive notifications</title>
  <script src="./pome.js"></script>
</head>
<body>
  <pome-setting-row heading="Receive notifications">
    <pome-switch label="Receive notifications" checked></pome-switch>
  </pome-setting-row>
  <output>On</output>
  <script>
    const statusText = document.querySelector('output')
    document.querySelector('pome-switch').addEventListener('change', event => {
      statusText.textContent = event.target.checked ? 'On' : 'Off'
    })
  </script>
</body>
</html>
```

HTML boolean attributes are true when present. Remove `checked` or set `element.checked = false` in JavaScript to switch it off.

## React 19

In `Notifications.jsx`, pass state through `checked` and use lowercase `onchange` for the custom element’s event.

```jsx
import { useState } from 'react'

export default function Notifications() {
  const [on, setOn] = useState(true)
  return (
    <pome-setting-row heading="Receive notifications">
      <pome-switch label="Receive notifications" checked={on}
        onchange={event => setOn(event.target.checked)} />
    </pome-setting-row>
  )
}
```

## Vue 3

Configure `isCustomElement` on the Vue plugin in `vite.config.js` so the compiler recognizes `pome-` tags.

```js
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue({
    template: { compilerOptions: { isCustomElement: tag => tag.startsWith('pome-') } }
  })]
})
```

Bind native properties and events in `Notifications.vue`. For Vue components with `v-model` and slots, use `@pome-ui/vue`.

```vue
<script setup>
import { ref } from 'vue'
const on = ref(true)
</script>

<template>
  <pome-setting-row heading="Receive notifications">
    <pome-switch label="Receive notifications" :checked="on" @change="on = $event.target.checked" />
  </pome-setting-row>
</template>
```

## Tables and events

After loading `pome.js`, assign arrays to the table’s `columns` and `rows` properties. Give each row a stable, unique `id` or choose another field with `row-key`.

```html
<pome-table label="Files" selectable page-size="10"></pome-table>
<script>
  const table = document.querySelector('pome-table')
  table.columns = [{ key: 'name', title: 'File name', sortable: true }]
  table.rows = [{ id: 1, name: 'Design.pdf' }, { id: 2, name: 'Icons.zip' }]
  table.addEventListener('selection-change', event => console.log(event.detail))
</script>
```

Read `event.detail` on `selection-change`, `sort-change` and `page-change` to get the selected row keys, sort state and page number respectively.

## Language, themes and browser support

Set `<html lang="en">` before mounting to enable English. Chinese is the default. Override the page language on a component with `lang="zh-CN"` or `lang="en"`. This affects built-in text and preserves labels and data from your application.

Set `data-pome-theme="dark"` on `<html>` for dark mode. Customize `--p-accent`, `--p-surface` and `--p-text` for accent, surface and text colors.

Use a modern browser with Custom Elements, Shadow DOM, constructable stylesheets and ElementInternals. Overlays also use the Dialog and Popover APIs. Try the working examples at `/native.html`, `/react.html` and `/vue.html` on the local docs site.

## Install a local build

To test a local change, install the workspace dependencies in the [Pome UI repository](https://github.com/moyifeng1997/Pome-UI) and run `corepack pnpm build:elements` followed by `corepack pnpm --filter @pome-ui/elements pack` at the repository root. Copy `packages/elements/pome-ui-elements-0.4.1.tgz` to your app’s root, run `npm install ./pome-ui-elements-0.4.1.tgz` and keep the archive for future installs.

## License

Pome UI uses the [MIT License](https://github.com/moyifeng1997/Pome-UI/blob/main/packages/elements/LICENSE). You can use, modify, distribute and sell the software, including as part of a closed-source product. Keep the copyright and permission notices in all copies or substantial portions of the software.
