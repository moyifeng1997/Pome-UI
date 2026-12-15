import { render } from './fallback.js'

export interface AuroraOptions {
  colors?: readonly [string, string, string]
  speed?: number
  intensity?: number
  interactive?: boolean
  parallax?: boolean
  /** Defaults to the mount element. Use a parent for a pointer-transparent backdrop. */
  container?: HTMLElement
  dark?: boolean
  paused?: boolean
}

export interface AuroraHandle {
  pause(): void
  resume(): void
  setDark(dark: boolean): void
  capture(target: HTMLCanvasElement): void
  dispose(): void
}

function mount(target: string | HTMLElement, options: AuroraOptions = {}): AuroraHandle {
  const element = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target
  if (!element) throw new Error('Aurora requires a mount element')
  const host = element
  const container = options.container ?? host
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const pointer = { x: 0, y: 0, strength: 0 }
  const goal = { ...pointer }
  let dark = options.dark ?? false
  let paused = options.paused ?? false
  let visible = false, disposed = false, loading = false, failed = false
  let frame = 0, last = 0, time = 0, scroll = 0
  let width = 0, height = 0
  let scene: ReturnType<typeof import('./scene.js').createScene> | undefined
  let flat: CanvasRenderingContext2D | null = null

  function surface() {
    const canvas = document.createElement('canvas')
    canvas.style.cssText = 'display:block;width:100%;height:100%;pointer-events:none'
    canvas.setAttribute('aria-hidden', 'true')
    return canvas
  }
  function draw() {
    if (!width || !height) return
    if (scene) scene.draw(time, pointer, scroll, dark)
    else if (flat) render(flat, width, height, time, pointer, dark, options.colors, paused || reduced.matches)
  }
  function resize() {
    width = host.clientWidth
    height = host.clientHeight
    if (!width || !height) return
    // Fog has no hard edges. A smaller drawing buffer also keeps high-DPI
    // displays from multiplying the cost of volume samples per frame.
    const ratio = Math.min(devicePixelRatio, width <= 950 ? .65 : .85, Math.sqrt(800_000 / (width * height)))
    if (scene) scene.resize(width, height, ratio)
    else if (flat) {
      flat.canvas.width = Math.round(width * ratio)
      flat.canvas.height = Math.round(height * ratio)
      flat.setTransform(flat.canvas.width / width, 0, 0, flat.canvas.height / height, 0, 0)
    }
    draw()
  }
  function showFlat() {
    if (!flat) {
      flat = surface().getContext('2d')
      if (flat) {
        flat.canvas.style.opacity = String(options.intensity ?? 1)
        host.append(flat.canvas)
      }
    }
    resize()
  }
  function releaseScene() {
    scene?.canvas.removeEventListener('webglcontextlost', fallback)
    scene?.dispose()
    scene = undefined
  }
  function fallback() {
    failed = true
    releaseScene()
    showFlat()
  }
  function active() {
    return visible && !document.hidden && !paused && !reduced.matches && !disposed
  }
  async function start() {
    if (loading || failed || scene) return
    loading = true
    const canvas = surface()
    let gl: WebGL2RenderingContext | null = null
    try {
      gl = canvas.getContext('webgl2', { alpha: true, antialias: false, depth: false })
      if (!gl) return fallback()
      const { createScene } = await import('./scene.js')
      if (!active()) return
      if (gl.isContextLost()) return fallback()
      scene = createScene(canvas, gl, options)
      resize()
      canvas.addEventListener('webglcontextlost', fallback)
      flat?.canvas.remove()
      flat = null
      host.append(canvas)
      canvas.animate([{opacity: 0}, {opacity: 1}], {duration: 420, easing: 'ease-out'})
    } catch (error) {
      if (!disposed) {
        console.warn('Aurora switched to Canvas 2D', error)
        fallback()
      }
    } finally {
      if (!scene && gl && !gl.isContextLost()) gl.getExtension('WEBGL_lose_context')?.loseContext()
      loading = false
    }
  }
  function tick(now: number) {
    frame = requestAnimationFrame(tick)
    const elapsed = now - last
    if (elapsed < 32) return
    last = now
    const dt = Math.min(elapsed / 1000, .06)
    time += dt * (options.speed ?? 1)
    const ease = 1 - Math.exp(-dt * 5)
    pointer.x += (goal.x - pointer.x) * ease
    pointer.y += (goal.y - pointer.y) * ease
    pointer.strength += (goal.strength - pointer.strength) * ease
    draw()
  }
  function updateScroll() {
    if (options.parallax === false || !active()) return
    const box = container.getBoundingClientRect()
    scroll = Math.max(0, Math.min(1, -box.top / Math.max(box.height, 1)))
  }
  function sync() {
    cancelAnimationFrame(frame)
    if (active()) {
      updateScroll()
      void start()
      last = performance.now()
      frame = requestAnimationFrame(tick)
    } else if (!disposed && !scene && !flat && (paused || reduced.matches)) {
      // A static frame should not require a WebGL context or a Three.js download.
      showFlat()
    }
  }
  function move(event: PointerEvent) {
    if (!active() || event.pointerType === 'touch') return
    const box = container.getBoundingClientRect()
    goal.x = (event.clientX - box.left) / box.width - .5
    goal.y = (event.clientY - box.top) / box.height - .5
    goal.strength = 1
  }
  function reset() { goal.x = goal.y = goal.strength = 0 }
  const size = new ResizeObserver(resize)
  const viewport = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    sync()
  })
  size.observe(host)
  viewport.observe(container)
  if (options.interactive !== false) {
    container.addEventListener('pointermove', move)
    container.addEventListener('pointerleave', reset)
  }
  window.addEventListener('scroll', updateScroll, { passive: true })
  document.addEventListener('visibilitychange', sync)
  reduced.addEventListener('change', sync)
  sync()
  return {
    pause() { paused = true; sync() },
    resume() { paused = false; sync() },
    setDark(value) { dark = value; draw() },
    capture(target) {
      const canvas = scene?.canvas ?? flat?.canvas
      if (!canvas) return
      // Capture in the same task as the WebGL draw, without preserveDrawingBuffer.
      if (scene) draw()
      target.width = canvas.width
      target.height = canvas.height
      target.getContext('2d')?.drawImage(canvas, 0, 0)
    },
    dispose() {
      disposed = true
      cancelAnimationFrame(frame)
      size.disconnect()
      viewport.disconnect()
      container.removeEventListener('pointermove', move)
      container.removeEventListener('pointerleave', reset)
      window.removeEventListener('scroll', updateScroll)
      document.removeEventListener('visibilitychange', sync)
      reduced.removeEventListener('change', sync)
      releaseScene()
      flat?.canvas.remove()
      flat = null
    },
  }
}

/** A still for small previews, without additional WebGL contexts or observers. */
function preview(canvas: HTMLCanvasElement, dark = false, colors?: AuroraOptions['colors']) {
  const context = canvas.getContext('2d')
  if (context) render(context, canvas.width, canvas.height, 0, { x: 0, y: 0 }, dark, colors, true)
}

export const Aurora = { mount, preview }
