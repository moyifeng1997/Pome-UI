import { computed, onMounted, onBeforeUnmount, reactive, ref, watch, type Ref, type ObjectDirective } from 'vue'
import { Aurora, type AuroraHandle } from '@pome-ui/effects'
import './lightField.css'

const mistColors = ['#39c4ff', '#1278fb', '#5c52f1'] as const
export const brandGradient = `linear-gradient(135deg, ${mistColors[0]}, ${mistColors[1]} 52%, ${mistColors[2]})`
export const hues = [0, 42, 116, -56]
export const wallpaperDefaults = { wall:0, brightness:100, animated:true }
export const paper = reactive({...wallpaperDefaults})
export const paperWritable = ref(true)
export const paperFilter = computed(() =>
  'hue-rotate(' + hues[paper.wall] + 'deg) brightness(' + paper.brightness + '%)')
const storageKey = 'pome-wallpaper-v1'
try {
  const saved = JSON.parse(localStorage.getItem(storageKey) ?? localStorage.getItem('pome-settings-v1') ?? '{}')
  if (Number.isInteger(saved.wall) && hues[saved.wall] !== undefined) paper.wall = saved.wall
  if (Number.isFinite(saved.brightness)) paper.brightness = Math.max(40, Math.min(120, saved.brightness))
  if (typeof saved.animated === 'boolean') paper.animated = saved.animated
} catch { /* Keep the default wallpaper. */ }
watch(paper, () => {
  try { localStorage.setItem(storageKey, JSON.stringify(paper)); paperWritable.value = true }
  catch { paperWritable.value = false }
})

export function wallpaperPreviews(): ObjectDirective<HTMLCanvasElement, boolean> {
  const stills = new Map<boolean, HTMLCanvasElement>()
  function paint(node: HTMLCanvasElement, dark: boolean) {
    let still = stills.get(dark)
    if (!still) {
      still = document.createElement('canvas')
      still.width = 640
      still.height = 360
      Aurora.preview(still, dark, mistColors)
      stills.set(dark, still)
    }
    node.width = still.width
    node.height = still.height
    node.getContext('2d')?.drawImage(still, 0, 0)
  }
  return {
    mounted(node, {value}) { paint(node, value) },
    updated(node, {value, oldValue}) { if (value !== oldValue) paint(node, value) },
  }
}

export function useLightField(host: Ref<HTMLElement | undefined>, paused: Ref<boolean>, dark: () => boolean) {
  let field: AuroraHandle | undefined
  onMounted(() => {
    const element = host.value!
    field = Aurora.mount(element, {
      colors: mistColors,
      container: element.closest<HTMLElement>('section,main') ?? element,
      dark: dark(),
      paused: paused.value,
    })
  })
  watch(paused, value => value ? field?.pause() : field?.resume())
  watch(dark, value => field?.setDark(value))
  onBeforeUnmount(() => field?.dispose())
  return (snapshot: HTMLCanvasElement) => field?.capture(snapshot)
}
