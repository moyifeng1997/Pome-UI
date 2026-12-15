export type TableKey = string | number
export type TableSort = { key: string; order: 'asc' | 'desc' }
export interface TableColumn {
  key: string
  title: string
  width?: string | number
  align?: 'left' | 'center' | 'right'
  sortable?: boolean
  compare?: (a: Record<string, unknown>, b: Record<string, unknown>) => number
  render?: (value: unknown, row: Record<string, unknown>) => Node | string | number
}
export interface PomeTable extends HTMLElement {
  columns: TableColumn[]
  rows: object[]
  selected: TableKey[]
  page: number
  pageSize: number
  query: string
  sort: TableSort | null
  rowKey: string
  loading: boolean
  selectable: boolean
}
export type GlassMaterial = 'ultra-thin' | 'thin' | 'regular' | 'thick' | 'opaque'
export type GlassTint = 'neutral' | 'blue' | 'violet' | 'rose' | 'mint'
export interface PomeGlass extends HTMLElement {
  material: GlassMaterial
  tint: GlassTint
  interactive: boolean
}
export interface PomeValue extends HTMLElement {
  get value(): string
  set value(v: string | number)
}
export interface PomeNumber extends HTMLElement { value: number }
export interface PomeField extends PomeValue {
  checked: boolean
  disabled: boolean
  options: string[]
}
export interface PomeDialog extends HTMLElement {
  open: boolean
  showModal(): void
  close(): void
}
export interface PomeButton extends HTMLElement { loading: boolean; disabled: boolean }
export interface PomeItem {
  label: string
  value: string
  icon?: string
  color?: string
  keywords?: string
  disabled?: boolean
}
export interface PomeNavigation extends HTMLElement { items: PomeItem[]; value: string }
export interface PomeDropdown extends HTMLElement { items: PomeItem[] }
export interface PomeCommand extends PomeDialog { items: PomeItem[] }
export interface PomeToast extends HTMLElement { open: boolean; show(message?: string): void; close(): void }
declare global {
  interface HTMLElementTagNameMap {
    'pome-navbar': PomeNavigation
    'pome-sidebar': PomeNavigation
    'pome-tab-bar': PomeNavigation
    'pome-dock': PomeNavigation
    'pome-dropdown': PomeDropdown
    'pome-drawer': PomeDialog
    'pome-command': PomeCommand
    'pome-toast': PomeToast
    'pome-button': PomeButton
    'pome-switch': PomeField
    'pome-checkbox': PomeField
    'pome-input': PomeField
    'pome-slider': PomeField
    'pome-select': PomeField
    'pome-segmented': PomeField
    'pome-search-input': PomeField
    'pome-avatar': HTMLElement
    'pome-badge': HTMLElement
    'pome-card': PomeGlass & { glass: boolean }
    'pome-glass': PomeGlass
    'pome-kbd': HTMLElement
    'pome-progress': PomeValue
    'pome-spinner': HTMLElement
    'pome-setting-row': HTMLElement
    'pome-statistic': PomeValue
    'pome-empty': HTMLElement
    'pome-skeleton': HTMLElement
    'pome-container': HTMLElement
    'pome-grid': HTMLElement
    'pome-row': HTMLElement
    'pome-col': HTMLElement
    'pome-stack': HTMLElement
    'pome-split': HTMLElement
    'pome-calendar': PomeValue
    'pome-pagination': PomeNumber
    'pome-dialog': PomeDialog
    'pome-tooltip': HTMLElement
    'pome-popover': HTMLElement
    'pome-table': PomeTable
  }
}
