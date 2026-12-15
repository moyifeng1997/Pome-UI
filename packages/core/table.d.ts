import type { LayoutSize } from './layout'
export type TableKey = string | number
export type TableSort = {
  key: string
  order: 'asc' | 'desc'
}
export type TableColumn<T extends object = Record<string, unknown>> = {
  key: string
  title: string
  align?: 'left' | 'center' | 'right'
  width?: LayoutSize
  sortable?: boolean
  compare?: (a: T, b: T) => number
}
export declare function tableRows<T extends object>(
  rows: readonly T[],
  columns: readonly TableColumn<T>[],
  query: string,
  sort: TableSort | null,
  locale?: string,
): readonly T[]
export declare function pageItems(n: number, end: number): number[]
