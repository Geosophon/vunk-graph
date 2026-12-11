/**
 * 生成 docs/virtual/demos.ts。
 *
 * 为什么需要这一步：`vike-vue-content` 发布包内部依赖 `virtual:vvc-demos`
 * 这个虚拟模块，它在 Vite 依赖预构建阶段会被解析成空对象，导致所有
 * `:::demo` 预览都渲染不出来。这里扫描 examples 目录，生成一份显式的
 * import map，由 vite.config.mts 里的 alias 顶替那个虚拟模块。
 */
import { readdirSync, statSync, writeFileSync } from 'node:fs'
import { join, posix } from 'node:path'

const appRoot = new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')
const demosDir = join(appRoot, 'examples')
const outFile = join(appRoot, 'virtual', 'demos.ts')
const dirKey = 'examples'

function walk (dir, base = '') {
  const out = []
  for (const name of readdirSync(dir)) {
    if (name.startsWith('.')) continue
    const full = join(dir, name)
    const rel = base ? posix.join(base, name) : name
    if (statSync(full).isDirectory()) out.push(...walk(full, rel))
    else if (name.endsWith('.vue')) out.push(rel)
  }
  return out.sort()
}

const demos = walk(demosDir)
const lines = demos.map((rel) => `    '${rel}': () => import('#e/${rel}'),`)

const content = `// 由 docs/scripts/gen-demo-registry.mjs 生成，勿手改。
// 作为 vike-vue-content 的 \`virtual:vvc-demos\` 替代：发布包的虚拟模块在依赖预构建
// 阶段会被解析成空对象，导致 \`:::demo\` 预览整块不渲染；这里用显式 import map 顶上。
import type { Component } from 'vue'

export const demosByDir: Record<string, Record<string, () => Promise<Component>>> = {
  ${dirKey}: {
${lines.join('\n')}
  },
}
`

writeFileSync(outFile, content, 'utf8')
console.log(`[gen-demo-registry] ${demos.length} demos -> virtual/demos.ts`)
