const clamp = value => Math.max(-1, Math.min(1, value))
const bindings = new WeakMap()

// Each binding owns only the inline properties it changes. Restore them on
// unmount, rebinding or a change to the system motion preference.
function bind(element, setup) {
  bindings.get(element)?.()
  const media = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')
  const saved = new Map()
  const style = element.style
  function write(property, value) {
    if (!saved.has(property)) saved.set(property, [style.getPropertyValue(property), style.getPropertyPriority(property)])
    style.setProperty(property, value)
  }
  let detach
  function reset() {
    detach?.()
    detach = undefined
    for (const [property, [value, priority]] of saved) style.setProperty(property, value, priority)
    saved.clear()
  }
  function refresh() {
    reset()
    if (!media?.matches) detach = setup(write)
  }
  function dispose() {
    if (bindings.get(element) !== dispose) return
    bindings.delete(element)
    media?.removeEventListener('change', refresh)
    reset()
  }
  refresh()
  bindings.set(element, dispose)
  media?.addEventListener('change', refresh)
  return dispose
}

function track(element, render) {
  const area = element.parentElement
  if (!area) throw new TypeError('A pointer effect needs a parent element')
  return bind(element, write => {
    let x = 0, y = 0, targetX = 0, targetY = 0, frame = 0, lastTime = 0
    const controller = new AbortController()
    const options = { signal: controller.signal }
    const draw = () => render(write, x, y, area)
    function tick(time) {
      const delta = lastTime ? time - lastTime : 16
      lastTime = time
      const mix = 1 - Math.exp(-delta / 60)
      x += (targetX - x) * mix
      y += (targetY - y) * mix
      if (Math.abs(x - targetX) + Math.abs(y - targetY) < .001) {
        x = targetX
        y = targetY
        frame = lastTime = 0
      } else frame = requestAnimationFrame(tick)
      draw()
    }
    function aim(nextX, nextY) {
      targetX = clamp(nextX)
      targetY = clamp(nextY)
      if (!frame) frame = requestAnimationFrame(tick)
    }
    function point(event) {
      if (!event.isPrimary) return
      const rect = area.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      aim(2 * (event.clientX - rect.left) / rect.width - 1, 2 * (event.clientY - rect.top) / rect.height - 1)
    }
    function center() { aim(0, 0) }
    area.addEventListener('pointermove', point, options)
    area.addEventListener('pointerdown', point, options)
    area.addEventListener('pointerleave', center, options)
    area.addEventListener('pointercancel', center, options)
    area.addEventListener('pointerup', event => { if (event.pointerType !== 'mouse') center() }, options)
    area.addEventListener('focusout', center, options)
    area.addEventListener('keydown', event => {
      const directions = { ArrowLeft: [-.3, 0], ArrowRight: [.3, 0], ArrowUp: [0, -.3], ArrowDown: [0, .3] }
      if (event.key === 'Escape') return center()
      const step = directions[event.key]
      if (!step || event.metaKey || event.ctrlKey || event.altKey) return
      event.preventDefault()
      aim(targetX + step[0], targetY + step[1])
    }, options)
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(draw) : null
    observer?.observe(area)
    draw()
    return () => {
      controller.abort()
      observer?.disconnect()
      cancelAnimationFrame(frame)
    }
  })
}

export function magnetic(element, { distance = 24 } = {}) {
  return track(element, (write, x, y) => {
    write('translate', x * distance + 'px ' + y * distance + 'px')
  })
}

export function tilt(element, { angle = 14 } = {}) {
  return track(element, (write, x, y) => {
    write('transform-style', 'preserve-3d')
    write('transform', 'perspective(800px) rotateX(' + -y * angle + 'deg) rotateY(' + x * angle + 'deg)')
  })
}

export function liquidGlass(element, { zoom = 1.4 } = {}) {
  return track(element, (write, x, y, area) => {
    const width = area.clientWidth, height = area.clientHeight
    const w = element.offsetWidth, h = element.offsetHeight
    const dx = x * Math.max(0, width - w) / 2
    const dy = y * Math.max(0, height - h) / 2
    const highlight = 'radial-gradient(circle at ' + (28 + x * 20) + '% ' + (18 + y * 16) + '%, #fffa, transparent 45%)'
    const background = getComputedStyle(area).backgroundImage
    write('translate', dx + 'px ' + dy + 'px')
    write('background-image', highlight + ', ' + background)
    write('background-size', '100% 100%, ' + width * zoom + 'px ' + height * zoom + 'px')
    write('background-position', 'center, ' + (w / 2 - (width / 2 + dx) * zoom) + 'px ' + (h / 2 - (height / 2 + dy) * zoom) + 'px')
    write('box-shadow', 'inset 0 2px 3px #fff, inset 0 -4px 8px #ffffffbd, inset 0 0 18px #fff9, 0 12px 28px #15266142')
  })
}

export function parallax(element, { container, distance = -60, range }) {
  return bind(element, write => {
    // Page scroll events fire on the document, not on its scrolling element.
    const doc = container.ownerDocument
    const target = container === doc.scrollingElement ? doc : container
    let frame = 0
    function draw() {
      frame = 0
      const span = range ?? (container.scrollHeight - container.clientHeight)
      const progress = span > 0 ? Math.max(0, Math.min(1, container.scrollTop / span)) : 0
      write('translate', '0 ' + progress * distance + 'px')
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw)
    }
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(schedule) : null
    observer?.observe(container)
    target.addEventListener('scroll', schedule, { passive: true })
    draw()
    return () => {
      target.removeEventListener('scroll', schedule)
      observer?.disconnect()
      cancelAnimationFrame(frame)
    }
  })
}
