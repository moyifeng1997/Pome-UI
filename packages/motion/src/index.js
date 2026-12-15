// Sample a damped oscillator from rest. Keep the last frame exactly at equilibrium.
const spring = Array.from({ length: 61 }, (_, i) => {
  const t = i / 60
  const displacement = i === 60 ? 0 :
    Math.exp(-7 * t) * (Math.cos(13 * t) + 7 / 13 * Math.sin(13 * t))
  return { scale: 1 - .48 * displacement, opacity: Math.min(1, t * 6) }
})

const enter = {
  fadeIn: [{ opacity: 0 }, { opacity: 1 }],
  rise: [{ translate: '0 32px', opacity: 0 }, { translate: '0 0', opacity: 1 }],
  slideIn: [{ translate: '-36px 0', opacity: 0 }, { translate: '0 0', opacity: 1 }],
  zoomIn: [{ scale: .65, opacity: 0 }, { scale: 1, opacity: 1 }],
  spring,
  flipIn: [{ rotate: 'y -90deg', opacity: 0 }, { rotate: 'y 0deg', opacity: 1 }],
  dropIn: [{ translate: '0 -32px', opacity: 0 }, { translate: '0 0', opacity: 1 }],
  slideInRight: [{ translate: '36px 0', opacity: 0 }, { translate: '0 0', opacity: 1 }],
}

const exit = {
  fadeOut: [...enter.fadeIn].reverse(),
  sink: [...enter.rise].reverse(),
  slideOut: [...enter.slideInRight].reverse(),
  zoomOut: [...enter.zoomIn].reverse(),
  popOut: [{ scale: 1, opacity: 1 }, { scale: 1.1, opacity: 1, offset: .32 }, { scale: .3, opacity: 0 }],
  flipOut: [...enter.flipIn].reverse(),
  liftOut: [...enter.dropIn].reverse(),
  slideOutLeft: [...enter.slideIn].reverse(),
}

const emphasis = {
  pulse: [1, 1.14, 1].map(scale => ({ scale })),
  shake: [0, -9, 8, -6, 4, -2, 0].map(x => ({ translate: x + 'px 0' })),
  bounce: [
    { translate: '0 0', easing: 'ease-out' },
    { translate: '0 -30%', offset: .3, easing: 'ease-in' },
    { translate: '0 0', offset: .58, easing: 'ease-out' },
    { translate: '0 -10%', offset: .78, easing: 'ease-in' },
    { translate: '0 0' },
  ],
  swing: [0, 14, -10, 6, -3, 0].map(angle => ({ rotate: angle + 'deg', transformOrigin: '50% 0' })),
  spin: [{ rotate: '0deg' }, { rotate: '360deg' }],
  stretch: ['1 1', '1.22 .8', '.86 1.14', '1.08 .92', '.96 1.04', '1 1'].map(scale => ({ scale })),
  heartbeat: [1, 1.16, 1, 1.13, 1, 1].map(scale => ({ scale })),
  wiggle: [0, -12, 10, -8, 6, -4, 2, 0].map(angle => ({ rotate: angle + 'deg', scale: angle ? 1.08 : 1 })),
}

const special = {
  blurIn: [{ filter: 'blur(12px)', opacity: 0 }, { filter: 'blur(0px)', opacity: 1 }],
  irisIn: [{ clipPath: 'circle(0% at center)' }, { clipPath: 'circle(72% at center)' }],
  wipeIn: [{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)' }],
  diagonalIn: [{ clipPath: 'polygon(0 0, 0% 0, 0 0%)' }, { clipPath: 'polygon(0 0, 200% 0, 0 200%)' }],
  rollIn: [{ translate: '-80% 0', rotate: '-105deg', opacity: 0 }, { translate: '0 0', rotate: '0deg', opacity: 1 }],
  unfoldIn: [{ rotate: 'x -90deg', opacity: 0 }, { rotate: 'x 0deg', opacity: 1 }]
    .map(frame => ({ ...frame, transformOrigin: '50% 0' })),
  spiralIn: [{ rotate: '-210deg', scale: .1, opacity: 0 }, { rotate: '0deg', scale: 1, opacity: 1 }],
  glow: [0, 1, 0].map(t => ({ filter: 'brightness(' + (1 + .25 * t) + ') drop-shadow(0 0 ' + 14 * t + 'px #65baff)' })),
}

const effects = { ...enter, ...exit, ...emphasis, ...special }
const names = group => Object.freeze(Object.keys(group))
export const presetGroups = Object.freeze({
  enter: names(enter), exit: names(exit), emphasis: names(emphasis), special: names(special),
})
export const presets = names(effects)
const running = new WeakMap()

function elements(target) {
  if (typeof target === 'string') {
    return typeof document === 'undefined' ? [] : [...document.querySelectorAll(target)]
  }
  return target?.nodeType === 1 ? [target] : [...new Set(target)]
}

function timing(value, key) {
  if (!Number.isFinite(value) || value < 0) throw new RangeError(key + ' must be finite and non-negative')
  return value
}

function defaultEasing(effect, leaving) {
  if (leaving) return effect === 'popOut' ? 'ease-in-out' : 'cubic-bezier(.4,0,.8,.4)'
  if (effect === 'pulse' || effect === 'spin' || effect === 'glow') return 'ease-in-out'
  if (effect === 'spring' || presetGroups.emphasis.includes(effect)) return 'linear'
  return 'cubic-bezier(.2,.8,.2,1)'
}

export function animate(target, effect, options = {}) {
  if (typeof effect === 'string' && !presets.includes(effect)) {
    throw new RangeError('Unknown Pome Motion preset: ' + effect)
  }
  const frames = typeof effect === 'string' ? effects[effect] : effect
  const duration = timing(options.duration ?? (effect === 'spring' ? 650 : 360), 'duration')
  const delay = timing(options.delay ?? 0, 'delay')
  const stagger = timing(options.stagger ?? 0, 'stagger')
  const leaving = presetGroups.exit.includes(effect)
  const easing = options.easing ?? defaultEasing(effect, leaving)
  const media = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')
  const active = new Set()
  const control = method => () => {
    for (const animation of active) {
      // A replaced animation may still be awaiting its cancellation microtask.
      if (animation.playState !== 'idle' && animation.playState !== 'finished') animation[method]()
    }
  }
  const cancel = control('cancel')
  const onChange = () => { if (media.matches) cancel() }
  // Keep earlier exits invisible until the last staggered element has finished.
  const tasks = []
  const cleanup = []
  function release() {
    media?.removeEventListener('change', onChange)
    cleanup.forEach(dispose => dispose())
    active.clear()
  }
  try {
    elements(target).forEach((element, index) => {
      running.get(element)?.cancel()
      if (media?.matches || !duration || !element.animate) return
      const keyframes = typeof frames === 'function' ? frames(element, index) : frames
      const animation = element.animate(keyframes, {
        duration, delay: delay + stagger * index, easing, fill: leaving ? 'both' : 'backwards',
      })
      active.add(animation)
      running.set(element, animation)
      tasks.push(animation.finished.catch(error => {
        if (error.name !== 'AbortError') throw error
      }))
      cleanup.push(() => {
        if (running.get(element) === animation) running.delete(element)
        if (leaving) animation.cancel()
      })
    })
  } catch (error) {
    cancel()
    release()
    throw error
  }
  if (active.size) media?.addEventListener('change', onChange)
  const finished = Promise.all(tasks).then(() => {}).finally(release)
  return { finished, cancel, pause: control('pause'), play: control('play'), finish: control('finish') }
}

export function inView(target, effect, { once = true, ...options } = {}) {
  const nodes = elements(target)
  if (!nodes.length || typeof IntersectionObserver === 'undefined') return () => {}
  const handles = new Set()
  let disposed = false
  const observer = new IntersectionObserver(entries => {
    if (disposed) return
    const visible = entries.filter(entry => entry.isIntersecting).map(entry => entry.target)
    if (!visible.length) return
    if (once) visible.forEach(node => observer.unobserve(node))
    const handle = animate(visible, effect, options)
    handles.add(handle)
    handle.finished.then(() => handles.delete(handle))
  })
  nodes.forEach(node => observer.observe(node))
  return () => {
    disposed = true
    observer.disconnect()
    handles.forEach(handle => handle.cancel())
    handles.clear()
  }
}

// Capture the current visual state before interrupting a transition, then measure
// the destination with no old animation influencing layout.
function layout(element, change, options, resize) {
  const before = element.getBoundingClientRect()
  const radius = getComputedStyle(element).borderRadius
  running.get(element)?.cancel()
  change()
  const after = element.getBoundingClientRect()
  if (!before.width || !before.height || !after.width || !after.height) {
    return animate([], [], options)
  }
  const endRadius = getComputedStyle(element).borderRadius
  const px = n => n + 'px'
  const from = { borderRadius: radius }
  const to = { borderRadius: endRadius }
  if (resize) {
    // Animate actual dimensions so the glyphs inside the capsule keep their shape.
    Object.assign(from, { width: px(before.width), height: px(before.height), boxSizing: 'border-box' })
    Object.assign(to, { width: px(after.width), height: px(after.height), boxSizing: 'border-box' })
  } else {
    Object.assign(from, {
      transformOrigin: '0 0',
      translate: px(before.left - after.left) + ' ' + px(before.top - after.top),
      scale: before.width / after.width + ' ' + before.height / after.height,
    })
    Object.assign(to, { transformOrigin: '0 0', translate: '0 0', scale: '1 1' })
  }
  return animate(element, [from, to], { duration: 480, ...options })
}

export function morph(element, change, options) {
  return layout(element, change, options, true)
}

export function sharedElement(element, change, options) {
  return layout(element, change, options, false)
}

export { magnetic, tilt, liquidGlass, parallax } from './interactions.js'

// Read both layouts in batches. Never interleave measurements with animation writes.
export function reorder(target, change, options) {
  const nodes = elements(target)
  const before = nodes.map(node => node.getBoundingClientRect())
  nodes.forEach(node => running.get(node)?.cancel())
  change()
  const after = nodes.map(node => node.getBoundingClientRect())
  return animate(nodes, (_, i) => {
    const a = before[i], b = after[i]
    if (!a.width || !a.height || !b.width || !b.height) return []
    return [
      { transformOrigin: '0 0', translate: (a.left - b.left) + 'px ' + (a.top - b.top) + 'px',
        scale: a.width / b.width + ' ' + a.height / b.height },
      { transformOrigin: '0 0', translate: '0 0', scale: '1 1' },
    ]
  }, options)
}

export function reveal(element, { x, y, ...options } = {}) {
  const { width, height } = element.getBoundingClientRect()
  x ??= width / 2
  y ??= height / 2
  const radius = Math.hypot(Math.max(x, width - x), Math.max(y, height - y))
  const origin = 'px at ' + x + 'px ' + y + 'px)'
  return animate(element, [{ clipPath: 'circle(0' + origin },
    { clipPath: 'circle(' + Math.ceil(radius) + origin }], { duration: 620, ...options })
}

const counters = new WeakMap()
export function countTo(element, value, { from, duration = 700, format = Math.round } = {}) {
  timing(duration, 'duration')
  const previous = counters.get(element)
  const start = from ?? previous?.value ?? Number(element.textContent)
  if (!Number.isFinite(start) || !Number.isFinite(value)) throw new RangeError('Use finite numbers for from and value')
  previous?.stop()
  const media = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')
  const state = { value: start, stop }
  counters.set(element, state)
  let frame
  function stop() {
    if (frame) cancelAnimationFrame(frame)
    frame = 0
    media?.removeEventListener('change', finish)
  }
  function render(n) {
    state.value = n
    element.textContent = String(format(n))
  }
  function finish() {
    stop()
    render(value)
  }
  const begin = performance.now()
  function tick(time) {
    const t = Math.max(0, (time - begin) / duration)
    if (t >= 1) return finish()
    render(start + (value - start) * (1 - (1 - t) ** 3))
    frame = requestAnimationFrame(tick)
  }
  if (!duration || media?.matches || start === value || typeof requestAnimationFrame === 'undefined') finish()
  else {
    render(start)
    media?.addEventListener('change', finish)
    frame = requestAnimationFrame(tick)
  }
  return stop
}

const swipes = new WeakMap()
export function swipe(element, { handle = element, axis = 'x', distance = -84, onChange } = {}) {
  if (!Number.isFinite(distance) || !distance) throw new RangeError('distance must be nonzero and finite')
  swipes.get(element)?.()
  const saved = element.style.translate
  const touch = handle.style.touchAction
  const expanded = handle.getAttribute('aria-expanded')
  const controller = new AbortController()
  const listen = (type, fn) => handle.addEventListener(type, fn, { signal: controller.signal })
  const vertical = axis === 'y'
  const position = event => vertical ? event.clientY : event.clientX
  const translate = value => (vertical ? '0 ' : '') + value + 'px'
  let open = expanded === 'true', drag, transition, suppressClick = false
  handle.style.touchAction = vertical ? 'pan-x' : 'pan-y'
  function paint() {
    handle.setAttribute('aria-expanded', String(open))
    element.style.translate = translate(open ? distance : 0)
  }
  function settle(next) {
    const before = getComputedStyle(element).translate
    transition?.cancel()
    const changed = open !== next
    open = next
    paint()
    transition = animate(element, [{ translate: before }, { translate: element.style.translate }], { duration: 280 })
    if (changed) onChange?.(open)
  }
  paint()
  listen('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return
    suppressClick = false
    drag = { id: event.pointerId, origin: position(event), offset: open ? distance : 0 }
    handle.setPointerCapture(event.pointerId)
  })
  listen('pointermove', event => {
    if (event.pointerId !== drag?.id) return
    const delta = position(event) - drag.origin
    if (!suppressClick && Math.abs(delta) < 5) return
    suppressClick = true
    transition?.cancel()
    const progress = Math.min(1, Math.max(0, Number(open) + delta / distance))
    drag.offset = distance * progress
    element.style.translate = translate(drag.offset)
  })
  listen('pointerup', event => {
    if (event.pointerId !== drag?.id) return
    if (suppressClick) settle(drag.offset / distance >= .5)
    drag = undefined
  })
  listen('lostpointercapture', event => {
    if (event.pointerId !== drag?.id) return
    drag = undefined
    settle(open)
  })
  listen('click', event => {
    if (!suppressClick || !event.detail) settle(!open)
    suppressClick = false
  })
  listen('keydown', event => {
    if (event.key === 'Escape') settle(false)
  })
  function dispose() {
    if (swipes.get(element) !== dispose) return
    swipes.delete(element)
    controller.abort()
    transition?.cancel()
    element.style.translate = saved
    handle.style.touchAction = touch
    if (expanded === null) handle.removeAttribute('aria-expanded')
    else handle.setAttribute('aria-expanded', expanded)
  }
  swipes.set(element, dispose)
  return dispose
}
