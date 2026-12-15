import { resolve } from 'node:path'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  root: 'site',
  base: './',
  // Discover lazy and demo dependencies together to avoid reloading open previews.
  optimizeDeps: { include: ['react', 'react-dom/client', '@pome-ui/effects > three'] },
  plugins: [vue({ template: { compilerOptions: {
    isCustomElement: tag => tag.startsWith('pome-'),
  } } })],
  build: {
    license: { fileName: 'THIRD-PARTY-LICENSES.md' },
    rollupOptions: {
      input: ['index', 'react', 'vue'].map(name => resolve('site', name + '.html')),
    },
  },
  resolve: {
    alias: [
      { find: '@pome-ui/effects', replacement: resolve('packages/effects/src/index.ts') },
      { find: '@pome-ui/motion', replacement: resolve('packages/motion/src/index.js') },
      { find: '@pome-ui/vue/style.css', replacement: resolve('packages/vue/src/style.css') },
      { find: '@pome-ui/vue', replacement: resolve('packages/vue/src/index.ts') },
    ],
  },
  test: { root: '.', include: ['tests/*.test.ts'], environment: 'jsdom' },
})
