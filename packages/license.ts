import { readFileSync } from 'node:fs'

// Standalone script downloads must carry the same notice as the archives.
const license = readFileSync(new URL('../LICENSE', import.meta.url), 'utf8')
export const licenseBanner = `/*!\n${license.trim()}\n*/`
