import { defineConfig } from 'vite'
import { licenseBanner } from '../license'

export default defineConfig({
  esbuild: { legalComments: 'inline' },
  build: {
    target: 'es2022',
    rollupOptions: { output: {
      banner: licenseBanner + '\nif (typeof window !== "undefined" && window.customElements) {',
      footer: '}',
    } },
    lib: { entry: 'src/index.js', name: 'Pome', formats: ['iife'], fileName: () => 'pome.js' },
  },
})
