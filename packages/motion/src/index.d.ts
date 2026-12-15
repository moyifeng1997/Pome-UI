export as namespace PomeMotion

export type Preset =
  | 'fadeIn' | 'rise' | 'slideIn' | 'zoomIn' | 'spring' | 'flipIn' | 'dropIn' | 'slideInRight'
  | 'fadeOut' | 'sink' | 'slideOut' | 'zoomOut' | 'popOut' | 'flipOut' | 'liftOut' | 'slideOutLeft'
  | 'pulse' | 'shake' | 'bounce' | 'swing' | 'spin' | 'stretch' | 'heartbeat' | 'wiggle'
  | 'blurIn' | 'irisIn' | 'wipeIn' | 'diagonalIn' | 'rollIn' | 'unfoldIn' | 'spiralIn' | 'glow'
export type PresetGroup = 'enter' | 'exit' | 'emphasis' | 'special'
export const presetGroups: Readonly<Record<PresetGroup, readonly Preset[]>>
export const presets: readonly Preset[]
export type Target = string | Element | Iterable<Element>
type Frames = Keyframe[] | PropertyIndexedKeyframes
export type Effect = Preset | Frames | ((element: Element, index: number) => Frames)

export interface MotionOptions {
  /** Milliseconds per target. */
  duration?: number
  delay?: number
  /** Extra delay per successive target in milliseconds. */
  stagger?: number
  easing?: string
}

export interface MotionHandle {
  /** Resolves once all animations finish or are cancelled. */
  finished: Promise<void>
  pause(): void
  play(): void
  finish(): void
  cancel(): void
}

export function animate(target: Target, effect: Effect, options?: MotionOptions): MotionHandle
export function inView(target: Target, effect: Effect, options?: MotionOptions & { once?: boolean }): () => void

/** Apply the new layout synchronously inside change. */
export function morph(element: HTMLElement, change: () => void, options?: MotionOptions): MotionHandle
export function sharedElement(element: HTMLElement, change: () => void, options?: MotionOptions): MotionHandle
/** Pointer effects track the element's parent. The returned function detaches the effect. */
export function magnetic(element: HTMLElement, options?: { distance?: number }): () => void
export function tilt(element: HTMLElement, options?: { angle?: number }): () => void
/** Center the lens over a parent with a single background sized to 100% 100%. */
export function liquidGlass(element: HTMLElement, options?: { zoom?: number }): () => void
/** Translate vertically by distance pixels over the first range pixels of scrolling (default: full scroll range). */
export function parallax(element: HTMLElement, options: { container: HTMLElement, distance?: number, range?: number }): () => void

/** Synchronously change layout while retaining the same element nodes. */
export function reorder(target: Target, change: () => void, options?: MotionOptions): MotionHandle
/** x and y are pixel offsets relative to the element's top left. */
export function reveal(element: Element, options?: MotionOptions & { x?: number, y?: number }): MotionHandle
export function countTo(element: HTMLElement, value: number, options?: {
  from?: number, duration?: number, format?: (value: number) => string | number
}): () => void
export function swipe(element: HTMLElement, options?: {
  handle?: HTMLElement, axis?: 'x' | 'y', distance?: number, onChange?: (open: boolean) => void
}): () => void
