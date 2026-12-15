import { PomeElement, node, button, parse, slot } from './base'

export class PomeButton extends PomeElement {
  static observedAttributes = ['disabled', 'loading', 'variant', 'label']
  properties = ['disabled', 'loading']
  control = node('button', 'p-button')
  get disabled() {
    return this.hasAttribute('disabled')
  }
  set disabled(v) {
    this.toggleAttribute('disabled', v)
  }
  get loading() {
    return this.hasAttribute('loading')
  }
  set loading(v) {
    this.toggleAttribute('loading', v)
  }
  render() {
    const b = this.control
    if (!b.parentNode) {
      b.type = 'button'
      b.innerHTML =
        '<span class="p-spin" aria-hidden="true"></span><span class="p-button-label"><slot></slot></span>'
      this.root.append(b)
    }
    b.dataset.variant = this.attr('variant', 'primary')
    b.disabled = this.disabled || this.loading
    b.setAttribute('aria-busy', String(this.loading))
    b.firstElementChild.toggleAttribute('hidden', !this.loading)
    b.ariaLabel = this.getAttribute('label')
  }
  click() {
    this.control.click()
  }
  focus(options) {
    this.control.focus(options)
  }
}

export class Field extends PomeElement {
  static formAssociated = true
  static observedAttributes = [
    'lang',
    'label',
    'placeholder',
    'value',
    'type',
    'min',
    'max',
    'step',
    'disabled',
    'checked',
    'indeterminate',
    'options',
    'required',
    'readonly',
  ]
  properties = ['value', 'checked', 'disabled', 'options']
  internals = this.attachInternals()
  initial
  fieldsetDisabled = false
  kind = this.localName.slice(5)
  control
  toggled = ['checkbox', 'switch'].includes(this.kind)

  get checked() {
    return this.hasAttribute('checked')
  }
  set checked(value) {
    this.toggleAttribute('checked', value)
  }
  get disabled() {
    return this.hasAttribute('disabled')
  }
  set disabled(value) {
    this.toggleAttribute('disabled', value)
  }
  get options() {
    const values = parse(this.getAttribute('options'), [])
    return Array.isArray(values) ? values.map(String) : []
  }
  set options(values) {
    this.setAttribute('options', JSON.stringify(values))
  }
  get value() {
    if (this.kind === 'slider' && this.control) return this.control.value
    return this.attr('value', this.toggled ? 'on' : (this.options[0] ?? ''))
  }
  set value(value) {
    this.setAttribute('value', String(value))
  }

  formResetCallback() {
    if (!this.initial) return
    this.checked = this.initial.checked
    if (this.initial.value === null) this.removeAttribute('value')
    else this.value = this.initial.value
  }
  formDisabledCallback(disabled) {
    this.fieldsetDisabled = disabled
    if (this.control) this.render()
  }
  focus(options) {
    const selected = this.root.querySelector('input:checked')
    ;(selected ?? this.control)?.focus(options)
  }

  mountField() {
    const root = this.root
    if (this.kind === 'switch') {
      const b = button('', '', () => {
        this.checked = !this.checked
        this.emit('input', this.checked)
        this.emit('change', this.checked)
      })
      b.className = 'p-switch'
      b.setAttribute('role', 'switch')
      b.append(node('span'))
      this.control = b
      root.append(b)
      return
    }
    if (this.kind === 'segmented') {
      const group = node('div', 'p-segments')
      group.setAttribute('role', 'radiogroup')
      root.append(group)
      return
    }
    if (this.kind === 'select') {
      this.control = node('select', 'p-input')
      root.append(this.control)
      return
    }
    const input = node('input', 'p-input')
    this.control = input
    if (this.kind === 'checkbox') {
      const label = node('label', 'p-check')
      input.type = 'checkbox'
      input.className = ''
      label.innerHTML =
        '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
      label.prepend(input)
      label.append(slot())
      root.append(label)
    } else if (this.kind === 'search-input') {
      input.type = 'search'
      const wrapper = node('div', 'p-search-input')
      wrapper.innerHTML =
        '<svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="8" cy="8" r="6"/><path d="m13 13 5 5"/></svg>'
      const clear = button(this.strings.clear, '×', () => {
        this.value = ''
        input.focus()
        this.emit('input', '')
        this.emit('change', '')
      })
      input.onkeydown = (e) => {
        if (e.key === 'Escape' && input.value && !e.isComposing) {
          e.preventDefault()
          e.stopPropagation()
          clear.click()
        }
      }
      wrapper.append(input, clear)
      root.append(wrapper)
    } else {
      if (this.kind === 'slider') {
        input.type = 'range'
        input.className = 'p-slider'
      }
      root.append(input)
    }
  }

  updateOptions() {
    const values = this.options
    if (this.kind === 'select') {
      this.control.replaceChildren(...values.map((v) => node('option', '', v)))
    } else {
      const group = this.root.querySelector('.p-segments')
      const thumb = node('i')
      thumb.style.setProperty('--count', String(values.length))
      group.replaceChildren(thumb)
      values.forEach((v) => {
        const radio = node('input')
        radio.type = 'radio'
        radio.name = 'choice'
        radio.value = v
        const label = node('label')
        label.append(radio, node('span', '', v))
        group.append(label)
        this.control = radio
      })
    }
  }

  render(attr) {
    if (!this.initial) {
      this.initial = { value: this.getAttribute('value'), checked: this.checked }
      this.mountField()
      for (const eventName of ['input', 'change']) {
        this.root.addEventListener(eventName, (e) => {
          const target = e.target
          e.stopPropagation()
          if (this.toggled) {
            const checked = target.checked
            this.removeAttribute('indeterminate')
            this.checked = checked
          } else this.value = target.value
          this.emit(eventName, this.toggled ? this.checked : this.value)
        })
      }
    }
    const disabled = this.disabled || this.fieldsetDisabled
    if ((!attr || attr === 'options') && ['segmented', 'select'].includes(this.kind))
      this.updateOptions()
    const c = this.control
    if (this.kind === 'segmented') {
      const group = this.root.querySelector('.p-segments')
      group.ariaLabel = this.getAttribute('label')
      const index = this.options.indexOf(this.value)
      const thumb = group.querySelector('i')
      thumb.hidden = index < 0
      thumb.style.setProperty('--offset', index * 100 + '%')
      group.querySelectorAll('input').forEach((el) => {
        el.checked = el.value === this.value
        el.disabled = disabled
      })
    } else {
      c.disabled = disabled
      c.ariaLabel = this.getAttribute('label')
      if (c instanceof HTMLButtonElement) {
        c.ariaChecked = String(this.checked)
        c.dataset.state = this.checked ? 'checked' : 'unchecked'
      } else if (c instanceof HTMLSelectElement) {
        c.value = this.value
      } else if (this.kind === 'checkbox') {
        c.checked = this.checked
        c.indeterminate = this.hasAttribute('indeterminate')
        this.root
          .querySelector('path')
          .setAttribute('d', c.indeterminate ? 'M4 9h10' : 'M4 9.2 7.4 12.5 14 5.4')
      } else if (this.kind === 'slider') {
        c.min = this.attr('min', '0')
        c.max = this.attr('max', '100')
        c.step = this.attr('step', '1')
        c.value = this.attr('value', c.min)
        c.style.setProperty(
          '--percent',
          ((Number(c.value) - Number(c.min)) / (Number(c.max) - Number(c.min) || 1)) * 100 + '%',
        )
      } else {
        const type = this.attr('type', 'text')
        if (
          this.kind === 'input' &&
          ['text', 'email', 'password', 'tel', 'url', 'number'].includes(type) &&
          c.type !== type
        )
          c.type = type
        c.placeholder = this.attr('placeholder')
        c.readOnly = this.hasAttribute('readonly')
        if (c.value !== this.value) c.value = this.value
        const clear = this.root.querySelector('button')
        if (clear) {
          clear.ariaLabel = this.strings.clear
          clear.hidden = !this.value || disabled || c.readOnly
        }
      }
    }
    const value = this.toggled && !this.checked ? null : this.value
    this.internals.setFormValue(value)
    if (this.hasAttribute('required') && !value)
      this.internals.setValidity({ valueMissing: true }, this.strings.required)
    else this.internals.setValidity({})
  }
}
