# Pome Motion

**简体中文** · [English](https://github.com/moyifeng1997/Pome-UI/blob/main/packages/motion/README.en.md) · [npm](https://www.npmjs.com/package/@pome-ui/motion) · [GitHub](https://github.com/moyifeng1997/Pome-UI) · [MIT 许可证](https://github.com/moyifeng1997/Pome-UI/blob/main/packages/motion/LICENSE)

独立的原生 JavaScript 动画库，基于 Web Animations API，无运行时依赖。可用于 HTML 元素、Pome 自定义元素，以及 React 和 Vue 组件中的 DOM 引用。

## 通过 npm 安装

在项目根目录安装 ES 模块。包中包含 TypeScript 类型声明。

```sh
npm install @pome-ui/motion
```

在目标元素挂载后调用 `animate` 或 `inView`。

```js
import { animate, inView } from '@pome-ui/motion'

const group = animate('.item', 'rise', { duration: 400, stagger: 70 })
const stop = inView('.card', 'zoomIn', { once: false })

// 页面卸载时调用 group.cancel() 和 stop()
```

## 浏览器脚本

将 `node_modules/@pome-ui/motion/dist/pome-motion.js` 复制到 HTML 文件旁，也可以从本地文档站 `/#/motion` 下载脚本并预览 32 种动画。浏览器加载脚本后，可通过全局对象 `PomeMotion` 调用动画。

```html
<script src="./pome-motion.js"></script>
<div class="item">照片</div>
<div class="item">音乐</div>
<script>
  PomeMotion.animate('.item', 'spring', { duration: 700, stagger: 100 })
</script>
```

## 6 个交互动效

动画库的交互动效页提供完整 HTML。浏览器可调用 `PomeMotion.morph` 等函数，ES 模块可按名称导入。

| 函数 | 用法 |
| --- | --- |
| `morph(node, change, options?)` | 在 change 中同步改变容器尺寸和圆角。适合灵动岛、展开面板等内容需要保持比例的场景。 |
| `sharedElement(node, change, options?)` | 在 change 中同步切换布局，保留同一个元素，从旧位置和尺寸过渡到新布局。 |
| `liquidGlass(lens, { zoom: 1.4 })` | 透镜以父容器的单层背景图为放大源。将透镜居中，父容器的 background-size 设为 100% 100%。仅模拟背景图的光学效果。 |
| `magnetic(button, { distance: 24 })` | 按钮跟随父容器内的指针，最大位移以像素为单位。 |
| `tilt(card, { angle: 14 })` | 卡片倾斜角度以度为单位，内部图层可用 translateZ 设置景深。 |
| `parallax(layer, { container, distance: -60 })` | 根据指定容器的纵向滚动进度平移图层，负值向上，单位为像素。 |

前两个函数返回与 animate 相同的控制器，默认时长 480 ms。其余函数返回清理函数，卸载时调用即可解绑并还原样式。同一个节点再次绑定时，新的指针或滚动效果会替换上一个绑定。需要组合效果时可使用嵌套元素。

指针效果跟踪父容器，支持触摸和方向键，按 Esc 回到中心。让父容器或内部控件可以获得焦点。触摸拖动区域可以设置 `touch-action: none`。开启减弱动态效果时，布局变更仍执行，指针跟随和视差暂停。

```js
import { morph, tilt } from '@pome-ui/motion'

const panel = document.querySelector('.panel')
panel.onclick = () => morph(panel, () => panel.classList.toggle('expanded'))
const stop = tilt(document.querySelector('.pass'), { angle: 18 })
// 组件卸载时调用 stop()
```

React 中可以在 effect 里返回清理函数。

```jsx
import { useEffect, useRef } from 'react'
import { magnetic } from '@pome-ui/motion'

export default function Favorite() {
  const button = useRef(null)
  useEffect(() => magnetic(button.current), [])
  return <div style={{ padding: 40 }}><button ref={button}>收藏</button></div>
}
```

Vue 中可以在挂载时绑定，在卸载时清理。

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
  <div style="padding: 40px"><button ref="button">收藏</button></div>
</template>
```

## 组件动效

在组件动效页可以体验列表重排、侧滑操作、底部抽屉、通知堆叠、图片揭示和数字滚动。

- `reorder(target, change, options?)` 在同步回调前后批量测量同一批元素的位置和尺寸，适合列表排序、卡片堆叠和展开。返回动画控制器。
- `swipe(element, { handle, axis, distance, onChange })` 沿 x 或 y 轴拖动，松开后吸附到最近的一端。默认沿 x 轴移动 −84 像素。把手默认是元素本身，推荐使用原生按钮。点击切换展开状态，按 Esc 收起。返回解绑函数。
- `reveal(element, { x, y, duration })` 从元素左上角起算的像素坐标向外扩展圆形裁剪区域。默认从中心开始，持续 620 毫秒。保留旧背景层直到控制器的 finished 兑现即可实现背景切换。
- `countTo(element, value, { from, duration, format })` 更新纯文本节点，首次从指定起点或元素当前的数字文本开始。重复调用时从前一次进度继续。默认四舍五入，时长 700 毫秒。已格式化的初始文本需要指定 from。返回停止函数。

## 32 种预设

可从 `presets` 读取全部名称，或通过 `presetGroups.enter`、`presetGroups.exit`、`presetGroups.emphasis` 和 `presetGroups.special` 分组读取。

| 分类 | 预设 |
| --- | --- |
| 入场 | `fadeIn` 淡入、`rise` 上浮、`slideIn` 向右滑入、`zoomIn` 缩放、`spring` 弹簧、`flipIn` 翻转、`dropIn` 下落、`slideInRight` 从右侧滑入 |
| 退场 | `fadeOut` 淡出、`sink` 下沉、`slideOut` 向右滑出、`zoomOut` 缩小、`popOut` 弹出消失、`flipOut` 翻出、`liftOut` 上移、`slideOutLeft` 向左滑出 |
| 强调 | `pulse` 脉冲、`shake` 摇动、`bounce` 弹跳、`swing` 摆动、`spin` 旋转、`stretch` 拉伸、`heartbeat` 心跳、`wiggle` 摇铃 |
| 特效 | `blurIn` 聚焦、`irisIn` 光圈、`wipeIn` 擦入、`diagonalIn` 斜切、`rollIn` 滚入、`unfoldIn` 展开、`spiralIn` 螺旋、`glow` 发光 |

退场时，先结束的元素会保持透明，直到整组完成。动画库会释放动画样式并保留 DOM。若希望元素持续隐藏，在 `finished` 兑现后根据当前界面状态隐藏或移除元素。取消或替换动画也会结束等待。

## API

- `animate(target, effect, options?)` 接受 CSS 选择器、单个元素或可迭代的元素集合。传入当前 DOM 的快照，后续新增的元素需要再次调用。
- `effect` 支持预设名、关键帧数组、按属性组织的关键帧对象和返回关键帧的函数 `(element, index) => frames`。
- `duration`、`delay`、`stagger` 均为非负毫秒数。单项时长默认 360 ms，弹簧默认 650 ms。起始延迟和逐项间隔默认 0。第 i 项延迟为 `delay + i * stagger`，从 0 开始计算。可传入 CSS 缓动函数 `easing`。
- 返回的控制器可暂停 `pause()`、继续 `play()`、提前结束 `finish()` 或取消 `cancel()`。全部结束或取消后 `finished` 会兑现。动画期间使用首帧填充延迟，结束后回到元素原有样式。重播时再次调用 `animate`，同一元素上前一次 Pome Motion 动画会被替换。
- `inView(target, effect, options?)` 在元素进入视口时播放，默认仅一次。用 `once: false` 重复触发。返回的函数停止观察并取消仍在播放的动画。浏览器缺少 IntersectionObserver 时保持内容可见。
- 系统开启减弱动态效果、浏览器缺少 Element.animate 或时长为 0 时跳过动画。播放中开启减弱动态效果也会取消动画。React 推荐在 effect 清理函数中取消，Vue 推荐在 onUnmounted 取消。

## 从源码安装

如需测试本地修改，在 [Pome UI 仓库](https://github.com/moyifeng1997/Pome-UI) 根目录安装依赖并运行 `corepack pnpm build:motion`，再运行 `corepack pnpm --filter @pome-ui/motion pack`。将 `packages/motion/pome-ui-motion-0.4.1.tgz` 复制到目标项目根目录，执行 `npm install ./pome-ui-motion-0.4.1.tgz` 并保留压缩包。

## 开源许可

Pome UI 采用 [MIT 许可证](https://github.com/moyifeng1997/Pome-UI/blob/main/packages/motion/LICENSE)。你可以免费使用、修改、分发和商用，也可以将它集成到闭源产品中。复制或分发软件的全部或重要部分时，请保留版权声明和许可声明。
