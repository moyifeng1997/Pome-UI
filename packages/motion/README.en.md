# Pome Motion

[简体中文](https://github.com/moyifeng1997/Pome-UI/blob/main/packages/motion/README.md) · **English** · [npm](https://www.npmjs.com/package/@pome-ui/motion) · [GitHub](https://github.com/moyifeng1997/Pome-UI) · [MIT License](https://github.com/moyifeng1997/Pome-UI/blob/main/packages/motion/LICENSE)

Pome Motion is a standalone JavaScript animation library built on the Web Animations API. It has no runtime dependencies. Animate HTML elements, Pome custom elements or DOM refs in React and Vue.

## Install from npm

Install the ES module in your project root. The package includes TypeScript declarations.

```sh
npm install @pome-ui/motion
```

Call `animate` and `inView` after mounting the target elements.

```js
import { animate, inView } from '@pome-ui/motion'

const group = animate('.item', 'rise', { duration: 400, stagger: 70 })
const stop = inView('.card', 'zoomIn', { once: false })

// Call group.cancel() and stop() on unmount.
```

## Browser script

Copy `node_modules/@pome-ui/motion/dist/pome-motion.js` next to your HTML file. You can also download the script and preview 32 presets at `/#/motion` on the local docs site. The script exposes the global `PomeMotion` object.

```html
<script src="./pome-motion.js"></script>
<div class="item">Photos</div>
<div class="item">Music</div>
<script>
  PomeMotion.animate('.item', 'spring', { duration: 700, stagger: 100 })
</script>
```

## Six interactive effects

The interactive demos at `/#/motion/interactive` include complete HTML examples. Use the global methods such as `PomeMotion.morph` or import named functions from the ES module.

| Function | Behavior |
| --- | --- |
| `morph(node, change, options?)` | Update size and corner radius synchronously inside `change`. The content retains its proportions as the panel expands. |
| `sharedElement(node, change, options?)` | Keep the same node, switch layouts synchronously and animate from the old position and size. |
| `liquidGlass(lens, { zoom: 1.4 })` | Center the lens over a parent with a single background image and `background-size: 100% 100%`. The effect magnifies that background. |
| `magnetic(button, { distance: 24 })` | Follow the pointer within the parent. Distance limits displacement in pixels. |
| `tilt(card, { angle: 14 })` | Tilt the card by up to the specified angle in degrees. Use `translateZ` on children for depth. |
| `parallax(layer, { container, distance: -60 })` | Move the layer in pixels as the container scrolls. Negative values move upward. |

The first two functions return the same controller as `animate` and default to 480 ms. The others return cleanup functions. Call them on unmount to detach listeners and restore styles. A new pointer or scroll binding replaces the previous binding on that node. Nest elements to combine effects.

Pointer effects track the parent and support touch and arrow keys. Make the parent or a child control focusable. Press Esc to recenter. You can apply `touch-action: none` to a dedicated drag area. Reduced motion keeps layout changes and pauses pointer tracking and parallax.

For a panel and a separate card, bind the two effects after both elements exist.

```js
import { morph, tilt } from '@pome-ui/motion'

const panel = document.querySelector('.panel')
panel.onclick = () => morph(panel, () => panel.classList.toggle('expanded'))
const stop = tilt(document.querySelector('.pass'), { angle: 18 })
// Call stop() on unmount.
```

### React

Return the cleanup function from an effect.

```jsx
import { useEffect, useRef } from 'react'
import { magnetic } from '@pome-ui/motion'

export default function Favorite() {
  const button = useRef(null)
  useEffect(() => magnetic(button.current), [])
  return <div style={{ padding: 40 }}><button ref={button}>Favorite</button></div>
}
```

### Vue

Set up the binding on mount and call the cleanup function on unmount.

```vue
<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { magnetic } from '@pome-ui/motion'

const button = ref(null)
let stop
onMounted(() => { stop = magnetic(button.value) })
onUnmounted(() => stop?.())
</script>

<template>
  <div style="padding: 40px"><button ref="button">Favorite</button></div>
</template>
```

## Component effects

Visit `/#/motion/components` for list reordering, swipe actions, bottom sheets, notification stacks, image reveals and animated counters.

- `reorder(target, change, options?)` measures the same nodes before and after a synchronous layout change. Use it for sorting lists and expanding stacks. It returns an animation controller.
- `swipe(element, { handle, axis, distance, onChange })` drags along x or y and snaps to the nearest end on release. The default offset is −84px on x. The element itself is the default handle. Use a button for keyboard access. Click to toggle or press Esc to close. The function returns a cleanup callback.
- `reveal(element, { x, y, duration })` expands a circular clip from pixel coordinates relative to the top left. It starts at the center by default and lasts 620 ms. Keep the previous background layer until the controller's `finished` promise resolves.
- `countTo(element, value, { from, duration, format })` updates plain text. It starts at `from` or the current numeric text and continues from the current value on subsequent calls. The default duration is 700 ms and the default formatter rounds to an integer. Supply `from` for formatted initial text. Call the returned function to stop the counter.

## 32 presets

Read every name from `presets` or access one of the four groups on `presetGroups`.

| Group | Presets |
| --- | --- |
| `enter` | `fadeIn`, `rise`, `slideIn`, `zoomIn`, `spring`, `flipIn`, `dropIn`, `slideInRight` |
| `exit` | `fadeOut`, `sink`, `slideOut`, `zoomOut`, `popOut`, `flipOut`, `liftOut`, `slideOutLeft` |
| `emphasis` | `pulse`, `shake`, `bounce`, `swing`, `spin`, `stretch`, `heartbeat`, `wiggle` |
| `special` | `blurIn`, `irisIn`, `wipeIn`, `diagonalIn`, `rollIn`, `unfoldIn`, `spiralIn`, `glow` |

During a group exit, elements that finish early stay transparent until the group finishes. The library then releases animation styles and keeps the DOM nodes. To keep an element hidden, check your application state before hiding or removing it when `finished` resolves. Cancellation and replacement also resolve the promise.

## API

- `animate(target, effect, options?)` accepts a CSS selector, an element or an iterable of elements. It captures the current set. Call it again for newly added elements.
- `effect` accepts a preset name, an array of keyframes, a property-indexed keyframe object or a function `(element, index) => frames`.
- `duration`, `delay` and `stagger` use nonnegative milliseconds. Duration defaults to 360 ms or 650 ms for `spring`. Delay and stagger default to 0. Target `i` starts after `delay + i * stagger`, starting at index 0. Pass a CSS timing function as `easing`.
- The controller exposes `pause()`, `play()`, `finish()` and `cancel()`. Its `finished` promise resolves when every animation finishes or is canceled. The first frame fills the delay. Original styles return after playback. Calling `animate` again replaces the previous Pome Motion animation on that element.
- `inView(target, effect, options?)` plays once on viewport entry by default. Set `once: false` to replay. Call the returned function to stop observing and cancel active animations. Content stays visible when the browser lacks IntersectionObserver.
- The library skips animation for reduced motion, zero duration or missing `Element.animate` support. Enabling reduced motion during playback cancels active animations. Cancel on cleanup in React or in `onUnmounted` in Vue.

## Install a local build

To test a local change, install the workspace dependencies in the [Pome UI repository](https://github.com/moyifeng1997/Pome-UI) and run `corepack pnpm build:motion` followed by `corepack pnpm --filter @pome-ui/motion pack` at the repository root. Copy `packages/motion/pome-ui-motion-0.4.0.tgz` to your app’s root, run `npm install ./pome-ui-motion-0.4.0.tgz` and keep the archive for future installs.

## License

Pome UI uses the [MIT License](https://github.com/moyifeng1997/Pome-UI/blob/main/packages/motion/LICENSE). You can use, modify, distribute and sell the software, including as part of a closed-source product. Keep the copyright and permission notices in all copies or substantial portions of the software.
