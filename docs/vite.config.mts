import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import vike from 'vike/plugin'
import { AliasOptions, UserConfig, defineConfig, loadEnv } from 'vite'
import { appRoot, srcRoot } from './path.config.ts'
import path from 'path'
import unocss from 'unocss/vite'

const alias: AliasOptions = [
  {
    find: '#s',
    replacement: srcRoot,
  },
  {
    find: '#p',
    replacement: path.resolve(appRoot, './pages'),
  },
  {
    find: '#e',
    replacement: path.resolve(appRoot, './examples'),
  },
  {
    find: '#',
    replacement: path.resolve(appRoot),
  },
  {
    /**
     * 发布包里的 `virtual:vvc-demos` 在依赖预构建阶段会被解析成空对象，
     * 结果所有 `:::demo` 预览都渲染不出来。用仓库内生成的静态 import map 顶替它。
     */
    find: /^virtual:vvc-demos$/,
    replacement: path.resolve(appRoot, './virtual/demos.ts'),
  },
]

export default defineConfig(async ({ mode }) => {
  const env = loadEnv(mode, process.cwd())
  /**
   * 站点子路径，由 .env.{mode} 的 VITE_BASE_URL 决定：
   * - 本地开发：「/」
   * - GitHub Pages 项目站点：「/vunk-graph」
   */
  const base = `${env.VITE_BASE_URL || ''}/`

  const config: UserConfig = {
    base,

    resolve: {
      alias,
    },

    server: {
      port: 9995,
    },

    // 这些包在 SSR 阶段有 CJS / 顶层副作用，交给 Vite 处理而不是当作外部依赖
    ssr: {
      noExternal: [
        '@vuesri-core/**',
        '@arcgis/core/**',
        '@vunk/skzz/**',
        '@skzz/platform/**',
        'esri/**',
        '@vunk/gsap/**',
        'vike-vue-content',
        'vike-vue-content/**',
      ],
    },

    build: {
      target: ['esnext'],
    },

    plugins: [
      vike({
        prerender: true,
      }),

      vue({
        include: [/\.vue$/],
      }),
      vueJsx({}),

      unocss(),
    ],

  }

  return config
})
