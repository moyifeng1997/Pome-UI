import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    target: 'es2022',
    rollupOptions: { output: {
      banner: 'if (typeof window !== "undefined" && window.customElements) {',
      footer: '}',
    } },
    lib: { entry: 'src/index.js', name: 'Pome', formats: ['iife'], fileName: () => 'pome.js' },
  },
})
