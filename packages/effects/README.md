# @pome-ui/effects

**简体中文** · [English](https://github.com/moyifeng1997/Pome-UI/blob/main/packages/effects/README.en.md) · [npm](https://www.npmjs.com/package/@pome-ui/effects) · [GitHub](https://github.com/moyifeng1997/Pome-UI) · [MIT 许可证](https://github.com/moyifeng1997/Pome-UI/blob/main/packages/effects/LICENSE)

`Aurora` 在指定容器中绘制从右上角向外不规则扩散的半透明雾气，可独立使用。请为容器设置宽高和背景色。浏览器支持 WebGL 2 且容器可见时才加载 Three.js。无 WebGL 2、上下文丢失或模块加载失败时使用 Canvas 2D。初次加载时若系统开启减弱动态效果，则显示静态画面。

## 通过 npm 安装

在支持 ES 模块的打包项目中运行以下命令。npm 会同时安装 Three.js。

```sh
npm install @pome-ui/effects
```

## 绘制雾气背景

在页面中添加容器，等容器挂载后再调用 `Aurora.mount`。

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

## 从源码安装

如需测试本地修改，在 [Pome UI 仓库](https://github.com/moyifeng1997/Pome-UI) 根目录安装依赖并运行 `corepack pnpm build:effects`，再运行 `corepack pnpm --filter @pome-ui/effects pack`。将 `packages/effects/pome-ui-effects-0.1.0.tgz` 复制到目标项目根目录，执行 `npm install ./pome-ui-effects-0.1.0.tgz` 并保留压缩包。
