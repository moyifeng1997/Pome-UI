import { messages } from './locale.js'

// Text and attribute values are always assigned via DOM APIs.
export function node(tag, className = '', text) {
  const el = document.createElement(tag)
  if (className) el.className = className
  if (text != null) el.textContent = text
  return el
}

export function slot(name = '') {
  const part = node('slot')
  part.name = name
  return part
}

export function button(label, text, run) {
  const el = node('button', '', text)
  el.type = 'button'
  el.setAttribute('aria-label', label)
  el.onclick = run
  return el
}

export function parse(raw, fallback) {
  if (!raw) return fallback
  try {
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

export class PomeElement extends (globalThis.HTMLElement ?? class {}) {
  root = this.attachShadow({ mode: 'open' })
  initialized = false
  properties = []

  connectedCallback() {
    if (!this.initialized) {
      // Replay values set before customElements.define upgraded this tag.
      for (const name of this.properties) {
        if (!Object.hasOwn(this, name)) continue
        const value = Reflect.get(this, name)
        Reflect.deleteProperty(this, name)
        Reflect.set(this, name, value)
      }
      this.initialized = true
    }
    this.render()
  }

  attributeChangedCallback(name, old, value) {
    if (this.initialized && this.isConnected && old !== value) this.render(name)
  }

  get strings() {
    return messages(this.closest('[lang]')?.lang || this.getRootNode().host?.closest('[lang]')?.lang)
  }

  attr(name, fallback = '') {
    return this.getAttribute(name) ?? fallback
  }

  num(name, fallback) {
    const raw = this.attr(name)
    return raw && Number.isFinite(Number(raw)) ? Number(raw) : fallback
  }

  size(name, fallback) {
    const raw = this.attr(name, fallback)
    return /^\d+(\.\d+)?$/.test(raw) ? raw + 'px' : raw
  }

  emit(type, detail) {
    this.dispatchEvent(new CustomEvent(type, { detail, bubbles: true, composed: true }))
  }
}
