import type { ObjectDirective } from 'vue'
import { reflect } from '../../core/glass'

export const vReflect: ObjectDirective<HTMLElement, boolean> = {
  mounted: (el, { value }) => reflect(el,value),
  updated: (el, { value }) => reflect(el,value),
  beforeUnmount: el => reflect(el,false),
}
