import { columnStyles, gridTracks, integer } from '../../core/layout'
import { PomeElement, node, slot, parse } from './base'

export class Display extends PomeElement {
  static observedAttributes = [
    'lang',
    'value',
    'label',
    'heading',
    'description',
    'name',
    'src',
    'tone',
    'height',
    'width',
    'circle',
    'precision',
    'locale',
    'gap',
    'row-gap',
    'columns',
    'min-width',
    'max-width',
    'padding',
    'direction',
    'wrap',
    'align',
    'justify',
    'sidebar-width',
    'min-content',
    'span',
    'offset',
    'xs',
    'sm',
    'md',
    'lg',
    'xl',
    'gutter',
  ]
  properties = ['value']
  get value() {
    return this.attr('value')
  }
  set value(v) {
    this.setAttribute('value', String(v))
  }

  render() {
    const kind = this.localName.slice(5)
    const label = this.attr('label')
    const heading = this.attr('heading', label)
    const description = this.attr('description')
    const div = node('div', 'p-' + kind)
    const style = div.style
    const gap = this.size('gap', '16px')
    switch (kind) {
      case 'badge':
        div.dataset.tone = this.attr('tone')
        break
      case 'kbd': {
        const key = node('kbd', 'p-kbd')
        key.append(slot())
        this.root.replaceChildren(key)
        return
      }
      case 'avatar': {
        const name = this.attr('name')
        div.setAttribute('role', 'img')
        div.ariaLabel = name
        const fallback = [...name.trim()].slice(0, 2).join('').toUpperCase()
        if (this.attr('src')) {
          const img = node('img')
          img.alt = ''
          img.onerror = () => {
            div.textContent = fallback
          }
          img.src = this.attr('src')
          div.append(img)
        } else div.textContent = fallback
        break
      }
      case 'progress': {
        const bar = node('progress', 'p-progress')
        bar.max = 100
        bar.value = this.num('value', 0)
        bar.ariaLabel = label
        this.root.replaceChildren(bar)
        return
      }
      case 'spinner':
        div.className = 'p-spin'
        div.setAttribute('role', 'status')
        div.ariaLabel = label || this.strings.loading
        break
      case 'setting-row': {
        div.className = 'p-setting'
        const body = node('div')
        body.append(node('strong', '', heading))
        if (description) body.append(node('small', '', description))
        div.append(slot('icon'), body, slot())
        break
      }
      case 'empty': {
        const icon = slot('icon')
        icon.innerHTML =
          '<svg width="44" height="40" viewBox="0 0 44 40" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 22 12 8h20l7 14M5 22h10l3 5h8l3-5h10v8a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4Z"/></svg>'
        div.append(icon, node('strong', '', heading || this.strings.empty))
        if (description) div.append(node('div', '', description))
        div.append(slot())
        break
      }
      case 'skeleton':
        div.setAttribute('aria-hidden', 'true')
        style.height = this.size('height', '14px')
        style.width = this.hasAttribute('circle') ? style.height : this.size('width', '100%')
        if (this.hasAttribute('circle')) style.borderRadius = '50%'
        break
      case 'statistic': {
        const digits = integer(this.num('precision', 0), 0, 20)
        const options = { minimumFractionDigits: digits, maximumFractionDigits: digits }
        let format
        try {
          format = new Intl.NumberFormat(this.attr('locale', this.strings.locale), options)
        } catch {
          format = new Intl.NumberFormat(this.strings.locale, options)
        }
        const amount = node('strong')
        amount.append(slot('prefix'), format.format(this.num('value', 0)), slot('suffix'))
        div.append(node('div', '', label), amount, slot())
        break
      }
      case 'grid':
        style.gridTemplateColumns = gridTracks(
          this.num('columns', 0) || 'auto',
          this.size('min-width', '240px'),
        )
        style.columnGap = gap
        style.rowGap = this.size('row-gap', gap)
        break
      case 'stack':
      case 'row':
        style.alignItems = this.attr('align')
        style.justifyContent = this.attr('justify')
        if (kind === 'row') {
          const gutter = this.size('gutter', '16px')
          style.setProperty('--p-gutter', gutter)
          style.rowGap = this.size('row-gap', gutter)
        } else {
          style.flexDirection = this.attr('direction') === 'horizontal' ? 'row' : 'column'
          style.flexWrap = this.hasAttribute('wrap') ? 'wrap' : 'nowrap'
          style.gap = this.size('gap', '12px')
        }
        break
      case 'col': {
        const sizes = { span: this.num('span', 24), offset: this.num('offset', 0) }
        for (const key of ['xs', 'sm', 'md', 'lg', 'xl']) {
          sizes[key] = parse(this.getAttribute(key), undefined)
        }
        for (const [key, value] of Object.entries(columnStyles(sizes)))
          this.style.setProperty(key, String(value))
        this.root.replaceChildren(slot())
        return
      }
      case 'split': {
        style.gap = this.size('gap', '20px')
        const side = node('div', 'p-split-side')
        const body = node('div', 'p-split-body')
        side.style.flexBasis = this.size('sidebar-width', '240px')
        body.style.minInlineSize = 'min(100%, ' + this.size('min-content', '420px') + ')'
        side.append(slot('sidebar'))
        body.append(slot())
        div.append(side, body)
        break
      }
      case 'container':
        style.maxWidth = this.size('max-width', '1200px')
        style.paddingInline = this.size('padding', 'clamp(16px, 4%, 40px)')
        break
    }
    if (!div.hasChildNodes()) div.append(slot())
    this.root.replaceChildren(div)
  }
}
