import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    target: 'es2022',
    lib: {
      entry: 'src/index.js',
      name: 'PomeMotion',
      formats: ['es', 'iife'],
      fileName: format => format === 'es' ? 'index.js' : 'pome-motion.js',
    },
  },
})
