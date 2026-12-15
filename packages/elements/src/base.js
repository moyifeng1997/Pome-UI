import { PomeElement as Base } from '../../core/element.js'
export { node, slot, button, parse } from '../../core/element.js'
import tokens from '../../core/tokens.css?inline'
import glass from '../../core/glass.css?inline'
import controls from '../../core/controls.css?inline'
import native from './native.css?inline'

const styles = new CSSStyleSheet()
styles.replaceSync(controls + glass + native)

export function installTheme() {
  if (document.querySelector('style[data-pome-elements]')) return
  const theme = document.createElement('style')
  theme.dataset.pomeElements = ''
  theme.textContent = tokens
  document.head.prepend(theme)
}

export class PomeElement extends Base {
  constructor() {
    super()
    this.root.adoptedStyleSheets = [styles]
  }
}
