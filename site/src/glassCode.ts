import type { GlassMaterial, GlassTint } from '@pome-ui/vue'

export function glassCode(language: string, material: GlassMaterial, tint: GlassTint, radius: number, interactive: boolean) {
  const attrs = 'material="' + material + '" tint="' + tint + '"' + (interactive ? ' interactive' : '')
  const style = '--p-glass-radius: ' + radius + 'px'
  if (language === 'Vue') return `<script setup>
import { PGlass } from '@pome-ui/vue'
import '@pome-ui/vue/style.css'
</script>

<template>
  <PGlass ${attrs}
    style="${style}">
    <strong>Liquid Glass</strong>
  </PGlass>
</template>`
  if (language === 'React 19') return `import '@pome-ui/elements'

export default function Example() {
  return (
    <pome-glass ${attrs}
      style={{ '--p-glass-radius': '${radius}px' }}>
      <strong>Liquid Glass</strong>
    </pome-glass>
  )
}`
  return `<script src="./pome.js"></script>
<pome-glass ${attrs}
  style="${style}">
  <strong>Liquid Glass</strong>
</pome-glass>`
}
