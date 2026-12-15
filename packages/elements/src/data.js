import { integer, length } from '../../core/layout.js'
import { pageItems, tableRows } from '../../core/table.js'
import { PomeElement, button, node, parse, slot } from './base.js'

function pager(strings, current, last, change, disabled = false) {
  const group = node('div', 'p-pagination')
  group.setAttribute('role', 'navigation')
  function add(n, label, text) {
    const item = button(label, text, () => change(n))
    item.disabled = disabled || n < 1 || n > last
    if (n === current) item.ariaCurrent = 'page'
    group.append(item)
  }
  add(current - 1, strings.prev, '‹')
  for (const n of pageItems(current, last)) {
    if (n) add(n, strings.page(n), String(n))
    else group.append(node('span', '', '…'))
  }
  add(current + 1, strings.next, '›')
  return group
}

export class PomePagination extends PomeElement {
  static observedAttributes = ['lang', 'total', 'page-size', 'value', 'label', 'disabled']
  properties = ['value']
  get last() {
    return Math.max(
      1,
      Math.ceil(this.num('total', 0) / Math.max(1, Math.floor(this.num('page-size', 10)))),
    )
  }
  get value() {
    return integer(this.num('value', 1), 1, this.last)
  }
  set value(v) {
    this.setAttribute('value', String(v))
  }
  render() {
    const nav = pager(
      this.strings, this.value,
      this.last,
      (n) => {
        this.value = n
        this.root.querySelector('[aria-current]')?.focus({ preventScroll: true })
        this.emit('change', this.value)
      },
      this.hasAttribute('disabled'),
    )
    nav.ariaLabel = this.attr('label', this.strings.pagination)
    this.root.replaceChildren(nav)
  }
}

function checkbox(label, checked, mixed, change) {
  const input = node('input')
  input.type = 'checkbox'
  input.ariaLabel = label
  input.checked = checked
  input.indeterminate = mixed
  input.onchange = (e) => {
    e.stopPropagation()
    change(input.checked)
  }
  return input
}

export class PomeTable extends PomeElement {
  static observedAttributes = ['lang',
    'label',
    'row-key',
    'query',
    'page-size',
    'page',
    'loading',
    'selectable',
    'compact',
    'striped',
    'max-height',
    'rows',
    'columns',
  ]
  properties = [
    'columns',
    'rows',
    'query',
    'page',
    'selected',
    'sort',
    'loading',
    'selectable',
    'pageSize',
    'rowKey',
  ]
  _rows
  _columns
  _selected = []
  _sort = null
  _page = 1
  refresh() {
    if (this.isConnected && this.initialized) this.render()
  }
  get columns() {
    return this._columns ?? parse(this.getAttribute('columns'), [])
  }
  set columns(v) {
    this._columns = v
    this.refresh()
  }
  get rows() {
    return this._rows ?? parse(this.getAttribute('rows'), [])
  }
  set rows(v) {
    this._rows = v
    this.refresh()
  }
  get rowKey() {
    return this.attr('row-key', 'id')
  }
  set rowKey(key) {
    this.setAttribute('row-key', key)
  }
  get query() {
    return this.attr('query')
  }
  set query(q) {
    this.setAttribute('query', q ?? '')
  }
  get selected() {
    return this._selected
  }
  set selected(keys) {
    this._selected = [...new Set(keys)]
    this.refresh()
  }
  get sort() {
    return this._sort
  }
  set sort(value) {
    this._sort = value
    this._page = 1
    this.refresh()
  }
  get page() {
    return this._page
  }
  set page(n) {
    this._page = Number(n)
    this.refresh()
  }
  get pageSize() {
    return integer(this.num('page-size', 0), 0, Number.MAX_SAFE_INTEGER)
  }
  set pageSize(n) {
    this.setAttribute('page-size', String(n))
  }
  get loading() {
    return this.hasAttribute('loading')
  }
  set loading(v) {
    this.toggleAttribute('loading', v)
  }
  get selectable() {
    return this.hasAttribute('selectable')
  }
  set selectable(v) {
    this.toggleAttribute('selectable', v)
  }
  sortBy(key) {
    if (this.sort?.key !== key) this.sort = { key, order: 'asc' }
    else this.sort = this.sort.order === 'asc' ? { key, order: 'desc' } : null
    this.emit('sort-change', this.sort)
  }
  pick(keys, enabled) {
    const selected = new Set(this.selected)
    for (const key of keys) enabled ? selected.add(key) : selected.delete(key)
    this.selected = [...selected]
    this.emit('selection-change', this.selected)
  }
  render(attr) {
    if (attr === 'query' || attr === 'page-size') this._page = 1
    if (attr === 'page' || (!this.root.firstChild && this.hasAttribute('page')))
      this._page = this.num('page', 1)
    const columns = this.columns
    const results = tableRows(this.rows, columns, this.query, this.sort, this.strings.locale)
    const size = this.pageSize
    const last = size ? Math.max(1, Math.ceil(results.length / size)) : 1
    if (!this.loading && columns.length) this._page = integer(this.page, 1, last)
    const rows = size ? results.slice((this.page - 1) * size, this.page * size) : results
    const selected = new Set(this.selected)
    const keys = rows.map((row) => row[this.rowKey])
    if (
      this.selectable &&
      (new Set(keys).size !== keys.length || keys.some((k) => !['number', 'string'].includes(typeof k)))
    ) {
      throw new TypeError('pome-table: ' + this.strings.rowKey)
    }
    const oldScroll = this.root.querySelector('.p-table-scroll')
    const active = this.root.activeElement?.getAttribute('aria-label')
    const wrap = node('div', 'p-table')
    wrap.classList.toggle('p-table-compact', this.hasAttribute('compact'))
    wrap.classList.toggle('p-table-striped', this.hasAttribute('striped'))
    wrap.ariaBusy = String(this.loading)
    const scroll = node('div', 'p-table-scroll')
    scroll.tabIndex = 0
    scroll.style.maxHeight = this.size('max-height', 'none')
    const table = node('table')
    table.ariaLabel = this.attr('label', this.strings.table)
    const head = table.createTHead().insertRow()
    const body = table.createTBody()
    scroll.append(table)
    wrap.append(scroll)
    if (this.selectable) {
      const th = node('th', 'p-pick')
      th.scope = 'col'
      const checked = keys.filter((key) => selected.has(key)).length
      const toggle = checkbox(
        this.strings.selectPage,
        checked > 0 && checked === keys.length,
        checked > 0 && checked < keys.length,
        (v) => this.pick(keys, v),
      )
      toggle.disabled = this.loading || !keys.length
      th.append(toggle)
      head.append(th)
    }
    for (const col of columns) {
      const th = node('th')
      th.scope = 'col'
      if (col.width != null) th.style.width = length(col.width)
      th.style.textAlign = col.align || 'left'
      if (col.sortable) {
        const order = this.sort?.key === col.key ? this.sort.order : null
        th.setAttribute('aria-sort', order ? (order === 'asc' ? 'ascending' : 'descending') : 'none')
        const trigger = button(col.title, col.title, () => this.sortBy(col.key))
        trigger.disabled = this.loading
        trigger.append(node('span', '', order ? (order === 'asc' ? '↑' : '↓') : '↕'))
        th.append(trigger)
      } else th.textContent = col.title
      head.append(th)
    }
    if (this.loading) {
      for (let i = 0; i < Math.min(5, size || 4); i++) {
        const tr = body.insertRow()
        for (let j = 0; j < columns.length + Number(this.selectable); j++)
          tr.insertCell().append(node('pome-skeleton'))
      }
    } else if (!rows.length) {
      const empty = node('div', 'p-table-empty')
      const custom = slot('empty')
      const message = node('pome-empty')
      if (this.query.trim()) message.setAttribute('heading', this.strings.noResults)
      custom.append(message)
      empty.append(custom)
      wrap.append(empty)
    } else {
      rows.forEach((row, i) => {
        const tr = body.insertRow()
        if (this.selectable) {
          const key = keys[i]
          tr.classList.toggle('is-picked', selected.has(key))
          const cell = tr.insertCell()
          cell.className = 'p-pick'
          cell.append(checkbox(this.strings.row + key, selected.has(key), false, (v) => this.pick([key], v)))
        }
        for (const col of columns) {
          const cell = tr.insertCell()
          cell.style.textAlign = col.align || 'left'
          const value = col.render ? col.render(row[col.key], row) : row[col.key]
          cell.append(value instanceof Node ? value : String(value ?? '—'))
        }
      })
      if (size) {
        const footer = node('div', 'p-table-footer')
        footer.append(node('span', '', this.strings.total(results.length, this.selectable ? selected.size : 0)))
        if (last > 1)
          footer.append(
            pager(this.strings, this.page, last, (n) => {
              this.page = n
              this.root.querySelector('[aria-current]')?.focus({ preventScroll: true })
              this.emit('page-change', n)
            }),
          )
        wrap.append(footer)
      }
    }
    this.root.replaceChildren(wrap)
    if (oldScroll) {
      scroll.scrollLeft = oldScroll.scrollLeft
      scroll.scrollTop = oldScroll.scrollTop
    }
    if (active)
      this.root
        .querySelector('[aria-label="' + CSS.escape(active) + '"]')
        ?.focus({ preventScroll: true })
  }
}
