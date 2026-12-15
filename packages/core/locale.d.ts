export function messages(lang?: string): {
  locale: string
  calendar: string
  prevMonth: string
  nextMonth: string
  weekdays: string[]
  month(year: number, month: number): string
  date(year: number, month: number, day: number): string
  prev: string
  next: string
  pagination: string
  page(value: number): string
  table: string
  scroll: string
  selectPage: string
  row: string
  total(count: number, selected: number): string
  rowKey: string
  empty: string
  noResults: string
  search: string
  clear: string
  loading: string
  required: string
  close: string
  dialog: string
  details: string
  navigation: string
  more: string
  command: string
  noCommands: string
  dismiss: string
}
