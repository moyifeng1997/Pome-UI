import { defineComponent, h, type PropType } from 'vue'
import type { GlassMaterial, GlassTint } from '../../core/glass'
import { defineApplication } from '../../core/application'

export interface PomeItem {
  label: string
  value: string
  icon?: string
  color?: string
  keywords?: string
  disabled?: boolean
}
const items = Array as PropType<PomeItem[]>
const select = (value: string) => typeof value === 'string'
const modalEvents = {
  'update:open': (open: boolean) => typeof open === 'boolean',
  close: () => true,
}

// Render browser elements directly so consumers do not need a compiler plugin.
function navigation(name: string) {
  return defineComponent({
    props: {
      modelValue: String, label: String, heading: String, items,
      material: String as PropType<GlassMaterial>, tint: String as PropType<GlassTint>, interactive: Boolean,
    },
    emits: { 'update:modelValue': select, change: select },
    setup(props, { slots, emit }) {
      defineApplication()
      return () => h('pome-' + name, {
        value: props.modelValue, label: props.label, heading: props.heading, items: props.items,
        material: props.material, tint: props.tint, interactive: props.interactive || undefined,
        onChange(event: CustomEvent<string>) {
          if (event.target !== event.currentTarget) return
          emit('update:modelValue', event.detail)
          emit('change', event.detail)
        },
      }, [
        ...(slots.start ? [h('span',{slot:'start'},slots.start())] : []),
        ...(slots.icon ? (props.items || []).map(item =>
          h('span',{key:item.value,slot:'icon-'+item.value,style:'display:grid'},slots.icon!({item}))) : []),
        slots.default?.(),
      ])
    },
  })
}

export const PNavbar = /* @__PURE__ */ navigation('navbar')
export const PSidebar = /* @__PURE__ */ navigation('sidebar')
export const PTabBar = /* @__PURE__ */ navigation('tab-bar')
export const PDock = /* @__PURE__ */ navigation('dock')

export const PDropdown = defineComponent({
  props: { label: String, items },
  emits: { choose: select },
  setup(props, { slots, emit }) {
    defineApplication()
    return () => h('pome-dropdown', { ...props, onChoose: (e: CustomEvent<string>) => emit('choose', e.detail) }, slots.default?.())
  },
})

function overlay(name: string) {
  return defineComponent({
    props: {
      open: Boolean, heading: String, label: String, items, message: String,
      side: String as PropType<'left'|'right'|'bottom'>, duration: Number,
    },
    emits: { ...modalEvents, choose: select },
    setup(props, { slots, emit }) {
      defineApplication()
      return () => h('pome-' + name, {
        ...props,
        onChoose(e: CustomEvent<string>) {
          if (e.currentTarget === e.target) emit('choose', e.detail)
        },
        onClose(e: Event) {
          if (e.currentTarget !== e.target) return
          emit('update:open', false)
          emit('close')
        },
      }, slots.default?.())
    },
  })
}
export const PDrawer = /* @__PURE__ */ overlay('drawer')
export const PCommand = /* @__PURE__ */ overlay('command')
export const PToast = /* @__PURE__ */ overlay('toast')
