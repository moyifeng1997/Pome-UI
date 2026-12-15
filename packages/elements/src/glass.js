import { PomeElement, node, slot } from './base'
import { reflect } from '../../core/glass'

export class Glass extends PomeElement {
  static observedAttributes = ['material','tint','interactive','glass']
  properties = ['material','tint','interactive','glass']
  panel = node('div',this.localName === 'pome-card' ? 'p-card' : 'p-glass-panel')

  get glass() { return this.hasAttribute('glass') }
  set glass(value) { this.toggleAttribute('glass', !!value) }
  get material() { return this.attr('material','regular') }
  set material(value) {
    if (value == null) this.removeAttribute('material')
    else this.setAttribute('material',value)
  }
  get tint() { return this.attr('tint','neutral') }
  set tint(value) { this.setAttribute('tint',value ?? 'neutral') }
  get interactive() { return this.hasAttribute('interactive') }
  set interactive(value) { this.toggleAttribute('interactive', !!value) }

  render() {
    const active = this.localName === 'pome-glass' || this.glass || this.hasAttribute('material')
    if (!this.panel.parentNode) {
      this.panel.setAttribute('part','surface')
      this.panel.append(slot())
      this.root.append(this.panel)
    }
    this.panel.classList.toggle('p-glass', active)
    this.panel.dataset.material = this.material
    this.panel.dataset.tint = this.tint
    reflect(this.panel, active && this.interactive && this.material !== 'opaque')
  }
  disconnectedCallback() { reflect(this.panel,false) }
}
