import type { ObjectDirective } from 'vue'
import { animate, inView, magnetic, parallax, sharedElement, type MotionHandle, type Preset } from '@pome-ui/motion'

const entering = [
  { opacity: 0, translate: '0 10px' },
  { opacity: 1, translate: '0 0' },
]

// A route change can unmount a view before its animations finish.
const disposers = new WeakMap<HTMLElement, () => void>()
function stop(node: HTMLElement) {
  disposers.get(node)?.()
  disposers.delete(node)
}

export const vReveal: ObjectDirective<HTMLElement> = {
  mounted(node) {
    disposers.set(node, inView(node, entering, { duration: 320 }))
  },
  unmounted: stop,
}

export const vHome: ObjectDirective<HTMLElement> = {
  mounted(root) {
    const hero = animate(root.querySelectorAll('.intro > *'), [
      { opacity: 0, translate: '0 16px' }, { opacity: 1, translate: '0 0' },
    ], { duration: 440, stagger: 50 })
    // Keep the heading as a stationary hit area while its text follows the pointer.
    const releaseTitle = matchMedia('(hover: hover) and (pointer: fine)').matches
      ? magnetic(root.querySelector<HTMLElement>('.wordmark')!, { distance: 14 })
      : undefined
    const cards = animate(root.querySelectorAll('.widgets > .p-card'), [
      { opacity: 0, scale: .96, translate: '0 24px' },
      { opacity: 1, scale: 1, translate: '0 0' },
    ], { duration: 510, delay: 180, stagger: matchMedia('(max-width:760px)').matches ? 0 : 55 })
    const swatches = animate(root.querySelectorAll('.swatches, .pages'), 'fadeIn', { duration: 280, delay: 340 })
    const stage = root.closest('.ambient')!
    const sky = animate(stage.querySelectorAll('.wallpaper'), [{ scale: 1.055 }, { scale: 1 }], { duration: 980 })
    const detach = parallax(stage.querySelector<HTMLElement>('.scenery')!, {
      container: document.documentElement, range: 1000, distance: 300,
    })
    disposers.set(root, () => {
      releaseTitle?.()
      detach()
      for (const group of [hero, cards, swatches, sky]) group.cancel()
    })
  },
  unmounted: stop,
}

function showPage(root: HTMLElement) {
  stop(root)
  // Async routes initially render a comment. Animate only the resolved view.
  if (!root.firstElementChild) {
    const observer = new MutationObserver(() => {
      if (root.firstElementChild) showPage(root)
    })
    observer.observe(root, { childList: true })
    disposers.set(root, () => observer.disconnect())
    return
  }
  // Keep the navigation and sidebar fixed while their content changes.
  const panel = root.querySelector('.detail section, .page-head') ?? root
  const group = animate(panel, entering, { duration: 235 })
  disposers.set(root, group.cancel)
}

export const vPage: ObjectDirective<HTMLElement, string> = {
  mounted: showPage,
  updated(root, { value, oldValue }) {
    if (value !== oldValue) showPage(root)
  },
  unmounted: stop,
}

export const vFeedback: ObjectDirective<HTMLElement> = {
  updated(node, { value, oldValue, arg }) {
    if (value === oldValue) return
    stop(node)
    const group = animate(node, (arg || 'pulse') as Preset, { duration: 290 })
    disposers.set(node, group.cancel)
  },
  unmounted: stop,
}

// The marker follows the actual label width, including changes after resize.
function alignMarker(marker: HTMLElement, move: boolean) {
  const link = marker.parentElement?.querySelector<HTMLElement>('a[aria-current="page"]')
  if (!link?.offsetWidth) {
    marker.hidden = true
    return
  }
  function place() {
    marker.hidden = false
    marker.style.left = link!.offsetLeft + 'px'
    marker.style.width = link!.offsetWidth + 'px'
  }
  if (move && !marker.hidden) return sharedElement(marker, place, { duration: 260 })
  place()
}

const markers = new WeakMap<HTMLElement, MotionHandle>()
export const vMarker: ObjectDirective<HTMLElement> = {
  mounted(node) {
    alignMarker(node, false)
    const resize = new ResizeObserver(() => alignMarker(node, false))
    resize.observe(node.parentElement!)
    disposers.set(node, () => {
      resize.disconnect()
      markers.get(node)?.cancel()
    })
  },
  updated(node, { value, oldValue }) {
    if (value !== oldValue) {
      const motion = alignMarker(node, true)
      if (motion) markers.set(node, motion)
    }
  },
  unmounted: stop,
}

export const vMenu: ObjectDirective<HTMLElement, boolean> = {
  updated(node, { value, oldValue }) {
    if (value === oldValue) return
    stop(node)
    if (!value) return
    const panel = animate(node, [{ opacity: 0, translate: '0 -8px' }, { opacity: 1, translate: '0 0' }], { duration: 180 })
    const items = animate(node.querySelectorAll('a'), 'fadeIn', { duration: 140, stagger: 18 })
    disposers.set(node, () => { panel.cancel(); items.cancel() })
  },
  unmounted: stop,
}

type Positions = Map<Element, DOMRect>
const positions = new WeakMap<HTMLElement, Positions>()
function boxes(grid: HTMLElement) {
  const result: Positions = new Map()
  for (const card of grid.children) {
    const rect = card.getBoundingClientRect()
    if (rect.bottom > 0 && rect.top < innerHeight) result.set(card, rect)
  }
  return result
}

function showGrid(grid: HTMLElement) {
  const before = positions.get(grid)
  positions.delete(grid)
  stop(grid)
  const current = boxes(grid)
  const handles: MotionHandle[] = []
  const arriving: Element[] = []
  for (const [card, rect] of current) {
    const last = before?.get(card)
    if (!last) {
      arriving.push(card)
      continue
    }
    const dx = last.left - rect.left, dy = last.top - rect.top
    if (Math.abs(dx) + Math.abs(dy) < 1) continue
    handles.push(animate(card, [
      { translate: dx + 'px ' + dy + 'px' }, { translate: '0 0' },
    ], { duration: 245 }))
  }
  // Only stagger the first few cards, even on very tall displays.
  handles.push(animate(arriving.slice(0, 6), entering, { duration: 230, stagger: before ? 14 : 28 }))
  const below = Array.from(grid.children).filter(card => !current.has(card))
  const release = inView(below, entering, { duration: 230 })
  disposers.set(grid, () => {
    release()
    handles.forEach(group => group.cancel())
  })
}

export const vGallery: ObjectDirective<HTMLElement> = {
  mounted: showGrid,
  beforeUpdate(grid, { value, oldValue }) {
    if (value !== oldValue) positions.set(grid, boxes(grid))
  },
  updated(grid) {
    if (positions.has(grid)) showGrid(grid)
  },
  unmounted: stop,
}
