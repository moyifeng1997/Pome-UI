export type GlassMaterial = 'ultra-thin' | 'thin' | 'regular' | 'thick' | 'opaque'
export type GlassTint = 'neutral' | 'blue' | 'violet' | 'rose' | 'mint'
export interface GlassProps {
  material?: GlassMaterial
  tint?: GlassTint
  interactive?: boolean
}
export function reflect(el: HTMLElement, enabled: boolean): void
