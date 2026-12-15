export type LayoutSize = string | number
export type LayoutAlign = 'start' | 'center' | 'end' | 'stretch' | 'baseline'
export type LayoutJustify =
  | 'start'
  | 'center'
  | 'end'
  | 'space-between'
  | 'space-around'
  | 'space-evenly'
export type ColumnSize =
  | number
  | {
      span?: number
      offset?: number
    }
export declare function length(value: LayoutSize): string
export declare function integer(value: number, min: number, max: number): number
export type ColumnProps = {
  span: number
  offset: number
} & Partial<Record<'xs' | 'sm' | 'md' | 'lg' | 'xl', ColumnSize>>
export declare function columnStyles(props: ColumnProps): Record<string, string | number>
export declare function gridTracks(columns: number | 'auto', minWidth: LayoutSize): string
