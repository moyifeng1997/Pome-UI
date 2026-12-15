// Only move the reflection. Moving the actual surface would move its controls.
const bindings = new WeakMap()
export function reflect(el, enabled) {
  if (!!bindings.get(el) === enabled) return
  if (!enabled) {
    bindings.get(el)?.()
    bindings.delete(el)
    return
  }
  if (!globalThis.matchMedia || !globalThis.CSS?.supports?.('background:color-mix(in srgb,red,blue)')) return
  if (!CSS.supports('backdrop-filter:blur(1px)') && !CSS.supports('-webkit-backdrop-filter:blur(1px)')) return
  const reduce = matchMedia('(prefers-reduced-motion: reduce), (prefers-reduced-transparency: reduce), (prefers-contrast: more), (forced-colors: active)')
  let frame = 0
  let x, y
  function clear() {
    cancelAnimationFrame(frame)
    frame = 0
    el.removeAttribute('data-lit')
    el.style.removeProperty('--_x')
    el.style.removeProperty('--_y')
  }
  function draw() {
    frame = 0
    const box = el.getBoundingClientRect()
    if (!box.width || !box.height) return
    el.style.setProperty('--_x', (x - box.left) / box.width * 100 + '%')
    el.style.setProperty('--_y', (y - box.top) / box.height * 100 + '%')
    el.setAttribute('data-lit','')
  }
  function move(e) {
    if (reduce.matches || !e.isPrimary) return
    x = e.clientX
    y = e.clientY
    if (!frame) frame = requestAnimationFrame(draw)
  }
  const controller = new AbortController()
  const options = { passive:true, signal:controller.signal }
  el.addEventListener('pointermove',move,options)
  el.addEventListener('pointerdown',move,options)
  el.addEventListener('pointerleave',clear,options)
  el.addEventListener('pointercancel',clear,options)
  el.addEventListener('pointerup',e => { if (e.pointerType !== 'mouse') clear() },options)
  reduce.addEventListener('change',clear,options)
  bindings.set(el, () => { controller.abort(); clear() })
}
