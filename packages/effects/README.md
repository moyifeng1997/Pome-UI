# @pome-ui/effects

**简体中文** · [English](README.en.md)

`Aurora` 在指定容器中绘制从右上角向外不规则扩散的半透明雾气，可独立使用。请为容器设置宽高和背景色。浏览器支持 WebGL 2 且容器可见时才加载 Three.js。无 WebGL 2、上下文丢失或模块加载失败时使用 Canvas 2D。初次加载时若系统开启减弱动态效果，则显示静态画面。

在仓库根目录运行 `corepack pnpm build:effects`，把 `site/public/pome-ui-effects-0.1.0.tgz` 复制到使用 ESM 构建工具的项目中，运行 `npm install ./pome-ui-effects-0.1.0.tgz`。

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

- `colors` 接收三种十六进制颜色。`speed` 是速度倍数，`intensity` 控制透明度，两者默认为 1。
- 如果背景层设置了 `pointer-events: none`，用 `container` 指定接收指针事件及检测滚动位置的父元素。`interactive` 与 `parallax` 默认开启。
- 调用 `field.pause()` 和 `field.resume()` 控制播放，或通过 `paused: true` 暂停启动。`field.setDark(false)` 切换为浅色光效，`field.capture(canvas)` 将当前一帧复制到另一块 2D 画布。
- 在 React 的 `useEffect` 清理函数、Vue 的 `onBeforeUnmount` 或移除容器前调用 `field.dispose()`，释放画布、GPU 资源和监听器。
