import { PomeElement, node, button } from './base'

function dayKey(date) {
  return [date.getFullYear(), date.getMonth() + 1, date.getDate()]
    .map((n) => String(n).padStart(2, '0'))
    .join('-')
}

export class PomeCalendar extends PomeElement {
  static observedAttributes = ['value', 'label', 'lang']
  properties = ['value']
  month = new Date()
  get value() {
    return this.attr('value', dayKey(new Date()))
  }
  set value(v) {
    this.setAttribute('value', v)
  }

  render(attr) {
    if (!attr || attr === 'value') {
      const date = new Date(this.value + 'T00:00:00')
      if (Number.isFinite(date.getTime())) this.month = date
    }
    const strings = this.strings
    const y = this.month.getFullYear()
    const m = this.month.getMonth()
    const calendar = node('section', 'p-calendar')
    calendar.ariaLabel = this.attr('label', strings.calendar)
    const head = node('header')
    const title = node('strong', '', strings.month(y, m))
    title.ariaLive = 'polite'
    head.append(title)
    for (const step of [-1, 1]) {
      head.append(
        button(step < 0 ? strings.prevMonth : strings.nextMonth, step < 0 ? '‹' : '›', () => {
          this.month = new Date(y, m + step, 1)
          this.render('month')
          this.root.querySelectorAll('button')[step < 0 ? 0 : 1].focus({ preventScroll: true })
        }),
      )
    }
    const days = node('div', 'p-days')
    for (const w of strings.weekdays) days.append(node('span', '', w))
    for (let i = 0; i < new Date(y, m, 1).getDay(); i++) days.append(node('i'))
    const count = new Date(y, m + 1, 0).getDate()
    for (let i = 1; i <= count; i++) {
      const key = dayKey(new Date(y, m, i))
      const choice = button(strings.locale === 'zh-CN' ? key : strings.date(y,m,i), String(i), () => {
        this.value = key
        this.root.querySelector('[aria-pressed="true"]')?.focus({ preventScroll: true })
        this.emit('change', key)
      })
      choice.setAttribute('aria-pressed', String(key === this.value))
      days.append(choice)
    }
    calendar.append(head, days)
    this.root.replaceChildren(calendar)
  }
}
