import { PomeElement, button, node, parse, slot } from './element.js'
import css from './application.css?inline'
import glass from './glass.css?inline'
import { reflect } from './glass.js'

let sheet
class Surface extends PomeElement {
  constructor() {
    super()
    if (!sheet) {
      sheet = new CSSStyleSheet()
      sheet.replaceSync(glass + css)
    }
    this.root.adoptedStyleSheets = [sheet]
  }

  properties = ['items', 'value', 'open']
  get items() {
    const items = this.options ?? parse(this.attr('items'), [])
    return Array.isArray(items) ? items.filter(item => item && typeof item.value === 'string' && item.label) : []
  }
  set items(value) {
    this.options = value
    if (this.initialized && this.isConnected) this.render('items')
  }
  get value() { return this.attr('value') }
  set value(value) { this.setAttribute('value', value ?? '') }
  get open() { return this.hasAttribute('open') }
  set open(value) { this.toggleAttribute('open', !!value) }
  close() { this.open = false }

  itemButton(item, run) {
    const el = button(item.label, '', run)
    el.disabled = !!item.disabled
    el.dataset.value = item.value
    if (this.localName === 'pome-dock') el.title = item.label
    const icon = node('span', 'icon')
    icon.setAttribute('aria-hidden', 'true')
    if (item.color && CSS.supports('color', item.color)) icon.style.setProperty('--tile', item.color)
    const graphic = slot('icon-' + item.value)
    graphic.textContent = item.icon || item.label.slice(0, 1)
    icon.append(graphic)
    el.append(icon, node('span', 'caption', item.label))
    return el
  }
}

// Home, End and arrows skip disabled entries in both menus and navigation.
function destination(key, index, length) {
  if (!length) return
  if (key === 'Home') return 0
  if (key === 'End') return length - 1
  if (key === 'ArrowRight' || key === 'ArrowDown') return (index + 1) % length
  if (key === 'ArrowLeft' || key === 'ArrowUp') return index <= 0 ? length - 1 : index - 1
}
function moveFocus(event, list) {
  const enabled = [...list.querySelectorAll('button:enabled')]
  const next = destination(event.key, enabled.indexOf(event.target), enabled.length)
  if (next === undefined) return
  event.preventDefault()
  enabled[next].focus()
}

class Navigation extends Surface {
  static observedAttributes = ['lang', 'items', 'label', 'value', 'heading', 'material', 'tint', 'flat', 'interactive']
  bar = node('nav', this.localName.slice(5))
  list = node('div', 'choices')
  titleNode = node('strong')
  disconnectedCallback() { reflect(this.bar,false) }
  render(name) {
    if (!this.bar.parentNode) {
      this.bar.append(slot('start'), this.titleNode, this.list, slot())
      this.list.onkeydown = e => moveFocus(e, this.list)
      this.root.append(this.bar)
    }
    this.bar.ariaLabel = this.attr('label') || this.attr('heading') || this.strings.navigation
    this.titleNode.textContent = this.attr('heading')
    if (!name || name === 'items') {
      const focused = this.root.activeElement?.dataset.value
      const entries = this.items.map(item => this.itemButton(item, () => {
        this.value = item.value
        this.emit('change', item.value)
      }))
      this.list.replaceChildren(...entries)
      entries.find(el => el.dataset.value === focused)?.focus({preventScroll:true})
    }
    const styled = this.localName !== 'pome-sidebar' && (this.localName !== 'pome-navbar' || this.list.childElementCount > 0)
    this.bar.classList.toggle('p-glass',styled)
    this.bar.dataset.material = this.hasAttribute('flat') ? 'opaque' : this.attr('material','regular')
    this.bar.dataset.tint = this.attr('tint','neutral')
    reflect(this.bar,styled && this.bar.dataset.material !== 'opaque' && this.hasAttribute('interactive'))
    for (const el of this.list.children) {
      if (el.dataset.value === this.value) el.setAttribute('aria-current', 'page')
      else el.removeAttribute('aria-current')
    }
  }
}

class Dropdown extends Surface {
  static observedAttributes = ['lang', 'items','label']
  trigger = button('', '', null)
  panel = node('div', 'menu')
  position = () => {
    const rect = this.trigger.getBoundingClientRect()
    const menu = this.panel
    const above = rect.top - 12
    const below = innerHeight - rect.bottom - 12
    menu.style.maxHeight = Math.max(48, above, below) + 'px'
    menu.style.left = Math.max(6, Math.min(innerWidth - menu.offsetWidth - 6, rect.right - menu.offsetWidth)) + 'px'
    const y = below < menu.offsetHeight && above > below ? rect.top - menu.offsetHeight - 6 : rect.bottom + 6
    menu.style.top = Math.max(6, Math.min(innerHeight - menu.offsetHeight - 6, y)) + 'px'
  }
  focusMenu(last = false) {
    this.trigger.setAttribute('aria-expanded','true')
    this.position()
    window.addEventListener('resize',this.position)
    window.addEventListener('scroll',this.position,true)
    const items = this.panel.querySelectorAll('button:enabled')
    items[last ? items.length - 1 : 0]?.focus({preventScroll:true})
  }
  hide() {
    if (this.panel.matches(':popover-open')) this.panel.hidePopover()
    this.trigger.focus({preventScroll:true})
  }
  cleanup() {
    this.trigger.setAttribute('aria-expanded','false')
    window.removeEventListener('resize',this.position)
    window.removeEventListener('scroll',this.position,true)
  }
  disconnectedCallback() { this.cleanup() }
  render() {
    const { panel, trigger } = this
    const focused = this.root.activeElement?.dataset.value
    if (!panel.parentNode) {
      panel.popover = 'auto'
      panel.setAttribute('role','menu')
      panel.id = 'menu'
      panel.onbeforetoggle = e => { if (e.newState === 'closed') this.cleanup() }
      panel.onkeydown = e => {
        if (e.key === 'Escape' || e.key === 'Tab') {
          if (e.key === 'Escape') e.preventDefault()
          this.hide()
        } else moveFocus(e, panel)
      }
      trigger.className = 'trigger'
      trigger.setAttribute('aria-haspopup','menu')
      trigger.setAttribute('aria-controls','menu')
      trigger.setAttribute('aria-expanded','false')
      trigger.popoverTargetElement = panel
      trigger.onkeydown = e => {
        if (['ArrowDown','ArrowUp'].includes(e.key)) {
          e.preventDefault()
          this.focusLast = e.key === 'ArrowUp'
          trigger.click()
        }
      }
      panel.ontoggle = () => {
        if (panel.matches(':popover-open')) this.focusMenu(this.focusLast)
        this.focusLast = false
      }
      this.root.append(trigger, panel)
    }
    trigger.ariaLabel = panel.ariaLabel = this.attr('label', this.strings.more)
    const content = slot()
    content.textContent = trigger.ariaLabel
    trigger.replaceChildren(content, node('span','chevron','⌄'))
    panel.replaceChildren(...this.items.map(item => {
      const el = this.itemButton(item, () => {
        this.hide()
        this.emit('choose', item.value)
      })
      el.setAttribute('role','menuitem')
      el.tabIndex = -1
      if (!item.icon) el.firstChild.hidden = true
      return el
    }))
    if (panel.matches(':popover-open')) {
      this.position()
      const enabled = [...panel.querySelectorAll('button:enabled')]
      ;(enabled.find(el => el.dataset.value === focused) || enabled[0])?.focus()
    }
  }
}

class Modal extends Surface {
  dialog = node('dialog', this.localName.slice(5))
  showModal() { this.open = true }
  mount(...children) {
    const d = this.dialog
    d.append(...children)
    d.oncancel = e => { e.preventDefault(); this.close() }
    d.onclose = () => {
      if (d.open) return
      this.close()
      this.emit('close', false)
    }
    d.onclick = e => {
      if (e.target !== d) return
      const r = d.getBoundingClientRect()
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) this.close()
    }
    this.root.append(d)
  }
  sync() {
    if (!this.open && this.dialog.open) this.dialog.close()
    if (this.open && !this.dialog.open) this.dialog.showModal()
  }
  disconnectedCallback() {
    if (this.dialog.open) this.dialog.close()
  }
}
class Drawer extends Modal {
  static observedAttributes = ['lang', 'open','heading','side']
  titleNode = node('strong')
  render() {
    if (!this.dialog.parentNode) {
      const header = node('header')
      const close = button(this.strings.close, '×', () => this.close())
      close.className = 'close'
      header.append(this.titleNode, close)
      this.mount(header, slot())
    }
    this.dialog.querySelector('.close').ariaLabel = this.strings.close
    this.titleNode.textContent = this.dialog.ariaLabel = this.attr('heading',this.strings.details)
    this.dialog.dataset.side = this.attr('side','right')
    this.sync()
  }
}

class Command extends Modal {
  static observedAttributes = ['lang', 'open','items','label']
  input = node('input')
  list = node('div', 'results')
  render() {
    const { input, list, dialog } = this
    if (!dialog.parentNode) {
      input.autofocus = true
      input.setAttribute('role','combobox')
      input.setAttribute('aria-expanded','true')
      input.setAttribute('aria-controls','choices')
      input.setAttribute('aria-autocomplete','list')
      input.oninput = () => this.filter()
      input.onkeydown = e => {
        if (e.isComposing) return
        if (e.key === 'Enter') {
          e.preventDefault()
          this.active?.click()
        }
        if (!['ArrowUp','ArrowDown','Home','End'].includes(e.key)) return
        const entries = [...list.querySelectorAll('button:enabled')]
        const index = destination(e.key, entries.indexOf(this.active), entries.length)
        if (index === undefined) return
        e.preventDefault()
        this.highlight(entries[index])
        this.active.scrollIntoView({block:'nearest'})
      }
      list.id = 'choices'
      list.setAttribute('role','listbox')
      const header = node('header')
      const close = button(this.strings.close,'Esc',() => this.close())
      header.append(input, close)
      this.mount(header, list)
    }
    dialog.querySelector('header button').ariaLabel = this.strings.close
    input.placeholder = input.ariaLabel = list.ariaLabel = dialog.ariaLabel = this.attr('label',this.strings.command)
    if (!dialog.open) input.value = ''
    this.filter()
    this.sync()
  }
  highlight(el) {
    this.active?.setAttribute('aria-selected','false')
    this.active = el
    if (!el) return this.input.removeAttribute('aria-activedescendant')
    el.setAttribute('aria-selected','true')
    this.input.setAttribute('aria-activedescendant',el.id)
  }
  filter() {
    const term = this.input.value.trim().toLowerCase()
    const matches = this.items.filter(item => [item.label,item.value,item.keywords].join(' ').toLowerCase().includes(term))
    const entries = matches.map((item, index) => {
      const el = this.itemButton(item, () => {
        this.close()
        this.emit('choose',item.value)
      })
      el.id = 'result-' + index
      el.setAttribute('role','option')
      el.tabIndex = -1
      el.onpointermove = () => { if (!el.disabled) this.highlight(el) }
      el.onmousedown = e => e.preventDefault()
      return el
    })
    this.list.replaceChildren(...entries)
    if (!entries.length) this.list.append(node('div','empty',this.strings.noCommands))
    this.list.scrollTop = 0
    this.highlight(entries.find(el => !el.disabled))
  }
}

class Toast extends Surface {
  static observedAttributes = ['lang', 'message','open','duration']
  panel = node('div','toast')
  text = node('span')
  show(message) {
    if (message != null) this.setAttribute('message',message)
    this.open = true
    this.schedule()
  }
  schedule() {
    clearTimeout(this.timer)
    const delay = this.num('duration',3000)
    if (this.open && delay > 0) this.timer = setTimeout(() => this.close(),delay)
  }
  disconnectedCallback() { clearTimeout(this.timer) }
  render() {
    const p = this.panel
    if (!p.parentNode) {
      p.popover = 'manual'
      p.setAttribute('role','status')
      const end = button(this.strings.dismiss,'×',() => this.close())
      end.className = 'close'
      p.append(this.text, end)
      p.onpointerenter = p.onfocusin = () => clearTimeout(this.timer)
      p.onpointerleave = p.onfocusout = () => this.schedule()
      this.root.append(p)
    }
    p.querySelector('.close').ariaLabel = this.strings.dismiss
    this.text.textContent = this.attr('message')
    if (this.open && !p.matches(':popover-open')) p.showPopover()
    if (!this.open && p.matches(':popover-open')) {
      p.hidePopover()
      this.emit('close',false)
    }
    this.schedule()
  }
}

export function defineApplication() {
  if (typeof customElements === 'undefined') return
  const types = { navbar:Navigation, sidebar:Navigation, 'tab-bar':Navigation, dock:Navigation, dropdown:Dropdown, command:Command, drawer:Drawer, toast:Toast }
  for (const [name, Base] of Object.entries(types)) {
    const tag = 'pome-' + name
    if (!customElements.get(tag)) customElements.define(tag, class extends Base {})
  }
}
