import { defineApplication } from '../../core/application.js'
import { installTheme } from './base.js'
import { PomeButton, Field } from './controls.js'
import { Glass } from './glass.js'
import { Display } from './display.js'
import { Floating, PomeDialog } from './overlays.js'
import { PomeCalendar } from './calendar.js'
import { PomePagination, PomeTable } from './data.js'

installTheme()
defineApplication()

function register(name, Component) {
  const tag = 'pome-' + name
  if (!customElements.get(tag)) customElements.define(tag, class extends Component {})
}

register('button', PomeButton)
register('card', Glass)
register('glass', Glass)
register('calendar', PomeCalendar)
register('pagination', PomePagination)
register('table', PomeTable)
register('dialog', PomeDialog)
for (const name of ['tooltip', 'popover']) register(name, Floating)
for (const name of ['input', 'search-input', 'select', 'slider', 'switch', 'checkbox', 'segmented'])
  register(name, Field)
for (const name of [
  'avatar',
  'badge',
  'kbd',
  'progress',
  'spinner',
  'setting-row',
  'statistic',
  'empty',
  'skeleton',
  'container',
  'grid',
  'row',
  'col',
  'stack',
  'split',
])
  register(name, Display)
