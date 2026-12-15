import { PomeElement, button, node, slot } from './base.js'

export class PomeDialog extends PomeElement {
  static observedAttributes = ['lang', 'open', 'heading', 'description']
  properties = ['open']
  dialog = node('dialog', 'p-card p-dialog')
  heading = node('h2')
  description = node('p')
  get open() {
    return this.hasAttribute('open')
  }
  set open(value) {
    this.toggleAttribute('open', value)
  }
  showModal() {
    this.open = true
  }
  close() {
    this.open = false
  }

  render() {
    const dialog = this.dialog
    if (!dialog.parentNode) {
      this.heading.id = 'title'
      this.description.id = 'description'
      dialog.setAttribute('aria-labelledby', 'title')
      dialog.setAttribute('aria-describedby', 'description')
      const close = button(this.strings.close, '×', () => this.close())
      close.className = 'p-close'
      dialog.append(this.heading, this.description, close, slot())
      dialog.onclose = () => {
        if (dialog.open) return
        this.open = false
        this.emit('close', false)
      }
      dialog.onclick = (e) => {
        if (e.target === dialog) {
          const rect = dialog.getBoundingClientRect()
          if (
            e.clientX < rect.left ||
            e.clientX > rect.right ||
            e.clientY < rect.top ||
            e.clientY > rect.bottom
          )
            this.close()
        }
      }
      this.root.append(dialog)
    }
    dialog.querySelector('.p-close').ariaLabel = this.strings.close
    this.heading.textContent = this.attr('heading', this.strings.dialog)
    this.description.textContent = this.attr('description')
    this.description.hidden = !this.description.textContent
    if (this.open && !dialog.open) dialog.showModal()
    if (!this.open && dialog.open) dialog.close()
  }
}

export class Floating extends PomeElement {
  static observedAttributes = ['lang', 'text', 'label']
  tip = this.localName === 'pome-tooltip'
  panel = node('div', this.tip ? 'p-tip' : 'p-card p-popover')
  trigger = slot(this.tip ? '' : 'trigger')
  position = () => {
    const box = this.getBoundingClientRect()
    const panel = this.panel
    const x = box.left + (box.width - panel.offsetWidth) / 2
    const above = box.top - panel.offsetHeight - 8
    const top =
      (this.tip && above >= 8) || box.bottom + panel.offsetHeight + 16 > innerHeight
        ? above
        : box.bottom + 8
    panel.style.left = Math.max(8, Math.min(innerWidth - panel.offsetWidth - 8, x)) + 'px'
    panel.style.top = Math.max(8, top) + 'px'
  }
  show = () => {
    if (!this.panel.matches(':popover-open')) this.panel.showPopover()
    this.position()
    window.addEventListener('resize', this.position)
    window.addEventListener('scroll', this.position, true)
  }
  hide = () => {
    if (this.panel.matches(':popover-open')) this.panel.hidePopover()
    this.cleanup()
  }
  cleanup() {
    window.removeEventListener('resize', this.position)
    window.removeEventListener('scroll', this.position, true)
  }
  disconnectedCallback() {
    this.cleanup()
  }
  render() {
    const p = this.panel
    if (!p.parentNode) {
      p.popover = this.tip ? 'manual' : 'auto'
      p.setAttribute('role', this.tip ? 'tooltip' : 'dialog')
      p.ontoggle = () => {
        if (!p.matches(':popover-open')) this.cleanup()
      }
      if (this.tip) {
        this.onpointerenter = this.show
        this.onpointerleave = this.hide
        this.addEventListener('focusin', this.show)
        this.addEventListener('focusout', this.hide)
        this.addEventListener('keydown', (e) => {
          if (e.key === 'Escape') this.hide()
        })
      } else {
        p.append(slot())
        this.trigger.onclick = () => (p.matches(':popover-open') ? this.hide() : this.show())
      }
      this.root.append(this.trigger, p)
    }
    if (this.tip) p.textContent = this.attr('text')
    else p.ariaLabel = this.attr('label', this.strings.details)
  }
}
