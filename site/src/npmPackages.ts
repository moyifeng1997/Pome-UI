import { version as elements } from '../../packages/elements/package.json'
import { version as vue } from '../../packages/vue/package.json'
import { version as motion } from '../../packages/motion/package.json'
import { version as effects } from '../../packages/effects/package.json'

export const versions = { elements, vue, motion, effects }
export type PackageId = keyof typeof versions
export const packageIds = Object.keys(versions) as PackageId[]
export const archive = (id: PackageId) => `pome-ui-${id}-${versions[id]}.tgz`
export const npmPage = (id: PackageId) => 'https://www.npmjs.com/package/@pome-ui/' + id
