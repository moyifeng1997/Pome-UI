# @pome-ui/effects

[简体中文](README.md) · **English**

`Aurora` renders translucent mist that curls and spreads from the upper right corner. Give the host a size and a background color. The effect loads Three.js when the container is visible and WebGL 2 is available. It falls back to Canvas 2D if WebGL 2 is unavailable, the context is lost or the module fails to load. With reduced motion enabled at startup, it draws a static frame.

Run `corepack pnpm build:effects` at the repository root. Copy `site/public/pome-ui-effects-0.1.0.tgz` to a project with an ESM bundler and run `npm install ./pome-ui-effects-0.1.0.tgz`.

```html
<div id="background" style="height: 70vh; background: #060c21" aria-hidden="true"></div>
```

```js
import { Aurora } from '@pome-ui/effects'

const field = Aurora.mount('#background', {
  colors: ['#22d8ff', '#1262ff', '#945aff'],
  speed: 0.8,
  intensity: 0.9,
  interactive: true,
  parallax: true,
  dark: true,
})
```

- `colors` accepts three hex colors. `speed` scales time and `intensity` scales opacity. Both default to 1.
- For a backdrop with `pointer-events: none`, set `container` to the parent element that receives pointer events and tracks scroll progress. Both `interactive` and `parallax` default to true.
- Call `field.pause()` and `field.resume()` to control playback or set `paused: true` to start paused. Use `field.setDark(false)` for a light background and `field.capture(canvas)` to copy a frame to a separate 2D canvas.
- Call `field.dispose()` in React effect cleanup, in Vue’s `onBeforeUnmount` or before removing the container to release the canvas, GPU resources and listeners.
