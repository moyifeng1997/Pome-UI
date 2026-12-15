# Pome UI

[简体中文](README.md) · **English** · [MIT License](./LICENSE)

Pome UI is an Apple-inspired Web component library. Use 39 custom elements in HTML, React 19 or Vue 3, or choose typed Vue components for Vue 3.5+. The independent motion library includes 32 presets, gestures and scroll parallax.

## Installation

Choose the package you need. Use `@pome-ui/elements` with React 19. For `v-model` and slots in Vue 3.5+, install `@pome-ui/vue` on its own. Motion and Effects also work independently.

Run the command you need in the directory containing your app’s `package.json`. Select a package name to view releases, dependencies and download counts on npm.

| Use case | npm package | Install | Docs |
| --- | --- | --- | --- |
| Custom elements in HTML, React 19 or Vue 3 | [@pome-ui/elements](https://www.npmjs.com/package/@pome-ui/elements) | `npm install @pome-ui/elements` | [Guide](packages/elements/README.en.md) |
| Vue 3.5+ components, slots and two-way binding | [@pome-ui/vue](https://www.npmjs.com/package/@pome-ui/vue) | `npm install @pome-ui/vue` | [Guide](packages/vue/README.en.md) |
| Standalone animations, gestures and parallax | [@pome-ui/motion](https://www.npmjs.com/package/@pome-ui/motion) | `npm install @pome-ui/motion` | [Guide](packages/motion/README.en.md) |
| Three.js liquid mist with Canvas fallback | [@pome-ui/effects](https://www.npmjs.com/package/@pome-ui/effects) | `npm install @pome-ui/effects` | [Guide](packages/effects/README.en.md) |

## Quick start

### Vanilla JS and React 19

Import `@pome-ui/elements` in the client entry point to register the elements and load their styles. Try a switch in your vanilla JS app’s `main.js`.

```js
import '@pome-ui/elements'

const toggle = document.createElement('pome-switch')
toggle.setAttribute('label', 'Notifications')
toggle.addEventListener('change', () => console.log(toggle.checked))
document.body.append(toggle)
```

In a React 19 app, use the custom element in `App.jsx`.

```jsx
import '@pome-ui/elements'

export default function App() {
  return <pome-switch label="Notifications" onchange={e => console.log(e.target.checked)} />
}
```

### Vue 3.5+

Add this example to `App.vue`. Import the stylesheet once per app.

```vue
<script setup>
import { ref } from 'vue'
import { PSwitch } from '@pome-ui/vue'
import '@pome-ui/vue/style.css'

const enabled = ref(true)
</script>

<template>
  <PSwitch v-model="enabled" label="Notifications" />
</template>
```

### Motion and background effects

This example uses both `@pome-ui/motion` and `@pome-ui/effects`. Add `<div id="hero" style="height: 60vh"></div>` to your page, then run the animation in the client entry point.

```js
import { animate } from '@pome-ui/motion'
import { Aurora } from '@pome-ui/effects'

const field = Aurora.mount('#hero', { dark: true })
const intro = animate('#hero', 'fadeIn', { duration: 450 })
```

Call `intro.cancel()` and `field.dispose()` when the view unmounts to release animations, canvases and event listeners.

## Local builds and previews

The four npm packages build independently under `packages/`. The docs site is a private workspace in `site/`. Run `corepack pnpm build:lib` to build only the library outputs. Run `corepack pnpm build:site` to build the libraries, prepare downloads and generate `site/dist/`. Site updates require no npm release.

Use Node.js 22.12+ or 24 with Corepack. Run these commands from the repository root.

```sh
corepack pnpm install --frozen-lockfile
corepack pnpm dev
```

Open the URL printed in the terminal. Visit `/#/guide` for installation instructions or `/#/components` to try the components. The development command builds all four packages first. Copy the script or archive you need from `site/public/` to your project.

For example, copy the Vue archive next to your app’s `package.json` and run `npm install ./pome-ui-vue-0.6.1.tgz` in that directory. Keep the archive for future installs.

## English and Chinese

Select **EN** in the site header to switch to English. The browser remembers your choice. Components default to Chinese. Set `<html lang="en">` before mounting to use English for dates, pagination, empty states and accessible labels. Use `lang="zh-CN"` for Chinese. Your labels and data stay unchanged.

You can also set the language on an individual component.

```html
<!-- HTML, React 19 and custom elements in Vue 3 -->
<pome-calendar lang="en"></pome-calendar>
<!-- @pome-ui/vue -->
<PPagination lang="en" :total="120" />
```

## HTML, React and Vue

Copy `packages/elements/dist/pome.js` next to your HTML file. Load the script once. It registers the elements and includes their styles.

```html
<script src="./pome.js"></script>
<pome-button>Save</pome-button>
<pome-switch label="Allow notifications" checked></pome-switch>
<script>
  document.querySelector('pome-switch').addEventListener('change', event => {
    console.log(event.target.checked)
  })
</script>
```

In a bundled app, install `@pome-ui/elements` and add `import '@pome-ui/elements'` once in the client entry point. The elements use Custom Elements, Shadow DOM, constructable stylesheets, ElementInternals, Dialog and Popover APIs. In a server-rendered app, render the tags on the server and register them in the browser.

| Demo | Integration |
| --- | --- |
| `/native.html` | Load the standalone script. The demo uses `example.css` for the surrounding layout. |
| `/react.html` | Pass `checked={on}` and listen with `onchange={e => setOn(e.target.checked)}`. Pass arrays as properties. See [React 19 source](site/src/integrations/react.jsx). |
| `/vue.html` | Configure the Vue compiler with `isCustomElement: tag => tag.startsWith('pome-')`. Bind `:checked="on" @change="on = $event.target.checked"`. See [Vue 3 source](site/src/integrations/VueDemo.vue). |

- HTML boolean attributes are true when present. Omit the attribute to turn it off. Use `name` to include form controls in submission and call `form.reset()` to restore defaults.
- Set table data through the `columns` and `rows` properties. The row key defaults to `id`. Override it with `row-key`. Read `event.detail` for `selection-change`, `sort-change` and `page-change`. A column's `render(value, row)` can return text or a DOM node.
- Set a dialog title with `heading`. Call `showModal()` and `close()` to control it. Set `data-pome-theme="dark"` on `<html>` for dark mode and customize inherited CSS variables.
- The custom elements and Vue packages share theme styles, layout, pagination and sorting. Only the Vue package depends on Vue and Reka UI.

## Liquid Glass

Open `/#/glass` to compare materials, backgrounds, tints, corners and pointer highlights. Copy a snippet for HTML, React 19 or Vue and supply your own background.

```html
<script src="./pome.js"></script>
<pome-glass material="thin" tint="blue" interactive style="--p-glass-radius: 28px">
  <strong>Liquid Glass</strong>
</pome-glass>
```

| Material | Backdrop blur | Suggested use |
| --- | --- | --- |
| `ultra-thin` | 5px | Decorative accents and small controls |
| `thin` | 13px | Floating toolbars |
| `regular` | 24px | Cards and navigation, the default |
| `thick` | 38px | Panels over busy backgrounds |
| `opaque` | None | Solid surfaces without a pointer highlight |

Choose `neutral`, `blue`, `violet`, `rose` or `mint` for `tint`. Set `--p-glass-radius` and `--p-glass-padding` to adjust spacing. Use `PGlass` with the Vue package or `pome-glass` with custom elements. Cards accept `glass` or a specific `material`. Navbar, TabBar and Dock share the same material options.

The effect combines backdrop blur, gradient edges and a local highlight. The optional `interactive` highlight follows the pointer and leaves keyboard and touch input available to child controls. Reduced motion disables tracking. High contrast, reduced transparency and lack of backdrop blur support trigger a solid fallback. Check text contrast on your chosen background.

## Settings and navigation

Try eight components at `/#/settings`. The demo stores its own preferences under `pome-settings-v1` in the browser. Press ⌘ K or Ctrl K, search for “wallpaper” or “icon size”, use the arrow keys to select a command and press Enter to run it. Esc closes the palette. The actions menu lets you edit the profile or restore defaults.

| Component | Custom elements and React 19 | Vue package |
| --- | --- | --- |
| Navbar, Sidebar, TabBar, Dock | Pass `items` and `value` and listen for `change`. | Bind `v-model` and customize icons with `#icon="{ item }"`. |
| Dropdown | Pass `items` and listen for `choose`. | `@choose` receives the action ID. |
| Command | Call `showModal()` or `close()`. Listen for `choose` and `close`. | Use `v-model:open` and `@choose`. |
| Drawer | Set `heading` and choose `left`, `right` or `bottom` for `side`. Call `showModal()` or `close()`. | Use `v-model:open` and the default slot. |
| Toast | Call `show('Saved')`. Set `duration` in milliseconds or use 0 for manual dismissal. | Use `v-model:open`, `message` and `duration`. |

Each entry in `items` needs a unique string `value` and a `label`. Optional fields include `disabled`, `icon`, `color` and `keywords`. Custom elements support named icon slots such as `slot="icon-wall"`. Read the selected value from `event.detail`. Navigation, menus and the command palette support arrow keys, Home and End. Bind the global shortcut in your application.

```html
<script src="./pome.js"></script>
<pome-sidebar label="Settings sections" value="appearance"
  items='[{"value":"appearance","label":"Appearance"},{"value":"wall","label":"Wallpaper"}]'>
</pome-sidebar>
<pome-toast></pome-toast>
<script>
  document.querySelector('pome-sidebar').addEventListener('change', event => {
    document.querySelector('pome-toast').show(event.detail === 'wall' ? 'Wallpaper selected' : 'Appearance selected')
  })
</script>
```

The eight Vue wrappers use the same custom elements. The Vue package registers them for you. See [shared behavior](packages/core/application.js) and [Vue wrappers](packages/vue/src/application.ts).

## Pome Motion

The home page, mobile navigation, filters and documentation transitions use Pome Motion. The [Vue directives](site/src/siteMotion.ts) clean up animations when views unmount and respect reduced motion.

- Open `/#/motion` to try the 32 entrance, exit, emphasis and special effects. Adjust duration and stagger, then copy examples for JavaScript, React or Vue.
- Open `/#/motion/interactive` for six interactive demos with complete HTML and JavaScript. After editing the browser library, run `corepack pnpm build:motion` and `corepack pnpm --dir site downloads`.
- Open `/#/motion/components` for list reordering, swipe actions, bottom sheets, notification stacks, image reveals and counters.

To use the standalone library, place `site/public/pome-motion.js` beside your HTML file.

```html
<script src="./pome-motion.js"></script>
<div class="item">Photos</div>
<div class="item">Music</div>
<script>
  PomeMotion.animate('.item', 'spring', { duration: 700, stagger: 100 })
</script>
```

Try `/motion.html` for the standalone demo or `/react.html` and `/vue.html` for animated tables. The [Motion guide](packages/motion/README.en.md) covers ES modules, playback, keyframes and scroll triggers.

## Local development

The repository pins pnpm 10.28.2. The home page includes a music player, Control Center and calendar. The browser synthesizes the music locally. Switches and brightness affect only the demo. Press ⌘ K or Ctrl K to search for components.

| Path | Contents |
| --- | --- |
| `packages/core` | Shared JavaScript and theme styles |
| `packages/elements/src` | Custom elements and declarations. Run `corepack pnpm build:elements` to build the browser script. |
| `packages/motion/src` | Motion code and declarations. Run `corepack pnpm build:motion` to refresh both formats. |
| `packages/effects/src` | Optional mist background. Run `corepack pnpm build:effects` to build the effects module. |
| `packages/vue/src` | Vue components and exports |
| `site/src/examples` | Live examples and the source displayed in the docs |
| `site/src/directory.ts`, `catalog.ts`, `api.ts` | Searchable directory, example loader and API descriptions |
| `tests` | Vitest and Playwright suites |

## Build and verify

Run the following commands at the repository root.

```sh
corepack pnpm test
corepack pnpm build
corepack pnpm exec playwright install chromium webkit
corepack pnpm test:e2e
```

Browser tests use port 5197 by default. Set `POME_PORT` to choose another port. The build checks types, builds and packages each library, then generates the static site in `site/dist`. Library files live in `packages/*/dist`. The development server hot-reloads source changes. Run `corepack pnpm build:lib` and `corepack pnpm --dir site downloads` to refresh downloads.

## Vue themes

Set `data-pome-theme="dark"` on `<html>` for dark mode. Customize `--p-accent`, `--p-surface` and `--p-text` to match your design.

## Responsive layouts

Choose **Templates** to preview or download two standalone pages. Open a downloaded HTML file offline with Pome UI, styles and artwork included. If you copy the page source, place `pome.js` next to the HTML file.

| Page | Layout and interactions | Customization |
| --- | --- | --- |
| `/#/templates/admin` Admin dashboard | Collapsible sidebar, mobile drawer, order search, sorting and pagination | Edit `orders` to populate the metrics and customer list |
| `/#/templates/discover` Travel discovery | Responsive cards, filters, trip details, favorites and bottom navigation | Edit `routes` and the inline SVGs. Favorites are stored in the browser. |

The templates use local sample data. Connect your own API and authentication service for production use.

Open `/#/layout` to adjust container width, column count and gaps. The preview width applies only to the demo. The copied code adapts to your container.

| Use case | Component | Configuration |
| --- | --- | --- |
| Card lists and galleries | PGrid | Set `min-width` for auto-fit or `columns` for a fixed count. |
| Forms and proportional layouts | PRow, PCol | Set `gutter`, `span`, `offset` and breakpoints. |
| Sidebar and content | PSplit | Columns stack below the sum of `sidebar-width`, `min-content` and `gap`. |
| Toolbars and vertical groups | PStack | Set `direction`, `align`, `justify`, `gap` and `wrap`. |
| Page content | PContainer | Set `max-width` and `padding`. |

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

Place each `PCol` directly inside a `PRow`. CSS container queries apply `xs`, `sm`, `md`, `lg` and `xl` at row widths of 0, 480, 768, 1024 and 1280px. Values carry over until a wider breakpoint overrides them. For example, `:sm="{ span: 12, offset: 6 }"` centers a half-width column. Use `:md="{ span: 8, offset: 0 }"` to reset its offset on wider rows. Span 0 hides the column. Numeric lengths use pixels. Strings accept CSS units such as rem.

## Data tables

Try the file list at `/#/components/Table`. The Data category also includes pagination, search, empty states, skeletons and statistics.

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

- Choose a stable, unique string or number for each row key. Select all affects only the current page. Selections survive page and filter changes. Remove deleted keys from `selected` when you permanently delete rows.
- Local tables search raw column values, sort and then paginate. Provide `compare(a, b)` on a column for custom ordering. Bind `v-model:sort` and `v-model:page` to read or control state.
- For server pagination, supply only the current page of rows, omit `query` and `page-size` and disable local sorting. Fetch data in the parent, bind a separate `PPagination` to the server total and page number, and set `loading` during requests.

## License

Pome UI uses the [MIT License](./LICENSE). You can use, modify, distribute and sell the software, including as part of a closed-source product. Keep the copyright and permission notices in all copies or substantial portions of the software.

Third-party dependencies and brand marks retain their respective licenses and rights. [Emil Kowalski’s design engineering skill](.agents/skills/emil-design-eng/LICENSE) retains its original MIT notice. The docs build writes bundled dependency licenses to `site/dist/THIRD-PARTY-LICENSES.md`.
