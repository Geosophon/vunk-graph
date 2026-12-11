import path from 'node:path'
import { fileURLToPath } from 'node:url'

const currentDir = path.dirname(fileURLToPath(import.meta.url))

export const appRoot = currentDir
export const srcRoot = path.resolve(appRoot, './src')
