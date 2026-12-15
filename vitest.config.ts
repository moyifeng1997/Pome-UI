import { resolve } from 'node:path'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@pome-ui/motion': resolve(import.meta.dirname, 'packages/motion/src/index.js'),
      '@pome-ui/vue': resolve(import.meta.dirname, 'packages/vue/src/index.ts'),
    },
  },
  test: { include: ['tests/*.test.ts'], environment: 'jsdom' },
})
