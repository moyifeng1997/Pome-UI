# @pome-ui/effects

[简体中文](https://github.com/moyifeng1997/Pome-UI/blob/main/packages/effects/README.md) · **English** · [npm](https://www.npmjs.com/package/@pome-ui/effects) · [GitHub](https://github.com/moyifeng1997/Pome-UI) · [MIT License](https://github.com/moyifeng1997/Pome-UI/blob/main/packages/effects/LICENSE)

`Aurora` renders translucent mist that curls and spreads from the upper right corner. Give the host a size and a background color. The effect loads Three.js when the container is visible and WebGL 2 is available. It falls back to Canvas 2D if WebGL 2 is unavailable, the context is lost or the module fails to load. With reduced motion enabled at startup, it draws a static frame.

## Install from npm

Run this command in a project with an ES module bundler. npm installs Three.js as a dependency.

```sh
npm install @pome-ui/effects
```

## Render a mist background

Add a container to your page and call `Aurora.mount` once the element is in the DOM.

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

## Install a local build

To test a local change, install the workspace dependencies in the [Pome UI repository](https://github.com/moyifeng1997/Pome-UI) and run `corepack pnpm build:effects` followed by `corepack pnpm --filter @pome-ui/effects pack` at the repository root. Copy `packages/effects/pome-ui-effects-0.1.1.tgz` to your app’s root, run `npm install ./pome-ui-effects-0.1.1.tgz` and keep the archive for future installs.
