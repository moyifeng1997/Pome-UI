import { execFileSync } from 'node:child_process'
import { copyFileSync, mkdirSync } from 'node:fs'
import { resolve } from 'node:path'
import manifest from './package.json' with { type: 'json' }

// Only the docs site needs downloadable archives and standalone browser scripts.
const output = resolve(import.meta.dirname, 'public')
mkdirSync(output, { recursive: true })
for (const name of Object.keys(manifest.dependencies).filter(name => name.startsWith('@pome-ui/'))) {
  const cwd = resolve(import.meta.dirname, 'node_modules', name)
  execFileSync('corepack', ['pnpm', 'pack', '--pack-destination', output], { cwd, stdio: 'inherit' })
}
for (const [pkg, file] of [['elements', 'pome.js'], ['motion', 'pome-motion.js']]) {
  copyFileSync(resolve(import.meta.dirname, 'node_modules/@pome-ui', pkg, 'dist', file), resolve(output, file))
}
