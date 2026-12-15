import { resolve } from 'node:path'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vitest/config'

const site = resolve(import.meta.dirname, 'site')

export default defineConfig(({ command }) => ({
  root: site,
  base: './',
  // Discover lazy and demo dependencies together to avoid reloading open previews.
  optimizeDeps: { include: ['react', 'react-dom/client', '@pome-ui/effects > three'] },
  plugins: [vue({ template: { compilerOptions: {
    isCustomElement: tag => tag.startsWith('pome-'),
  } } })],
  build: {
    license: { fileName: 'THIRD-PARTY-LICENSES.md' },
    rollupOptions: {
      input: ['index', 'react', 'vue'].map(name => resolve(site, name + '.html')),
    },
  },
  // Local previews and tests use source for hot updates. Production uses package exports.
  resolve: {
    alias: command === 'serve' ? [
      { find: '@pome-ui/effects', replacement: resolve(import.meta.dirname, 'packages/effects/src/index.ts') },
      { find: '@pome-ui/motion', replacement: resolve(import.meta.dirname, 'packages/motion/src/index.js') },
      { find: '@pome-ui/vue/style.css', replacement: resolve(import.meta.dirname, 'packages/vue/src/style.css') },
      { find: '@pome-ui/vue', replacement: resolve(import.meta.dirname, 'packages/vue/src/index.ts') },
    ] : [],
  },
  test: { root: import.meta.dirname, include: ['tests/*.test.ts'], environment: 'jsdom' },
}))
