import { defineConfig } from 'vite'
import { licenseBanner } from '../license'

export default defineConfig({
  esbuild: { legalComments: 'inline' },
  build: {
    target: 'es2022',
    rollupOptions: { output: { banner: licenseBanner } },
    lib: {
      entry: 'src/index.js',
      name: 'PomeMotion',
      formats: ['es', 'iife'],
      fileName: format => format === 'es' ? 'index.js' : 'pome-motion.js',
    },
  },
})
