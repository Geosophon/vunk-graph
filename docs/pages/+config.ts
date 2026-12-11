import type { Config } from 'vike/types'
import vikeVue from 'vike-vue/config'
import vikeVueContent from 'vike-vue-content/config'
import { defineTheme } from 'vike-vue-content/theme'

const vunk = defineTheme({
  name: 'vunk',
  fonts: {
    sans: "'Inter', -apple-system, 'PingFang SC', 'Microsoft YaHei', sans-serif",
  },
  radius: '0.5rem',
  light: {
    primary: '#3b82f6',
    neutral: 'slate',
  },
  dark: {
    primary: '#60a5fa',
    neutral: 'slate',
  },
})

export default {
  title: '@vunk/graph',
  description: '基于 Vue 3、Graphology 与 Sigma.js 的关系图谱组件库',
  prerender: true,
  extends: [vikeVue, vikeVueContent],

  theme: 'vunk',
  themes: [vunk],

  // 落地页等非 docs 页面也需要顶栏导航，数据与 docs 侧边栏同源
  headerNav: {
    collection: 'zh-CN',
    contentDir: 'content',
    base: '/zh-CN',
  },
} satisfies Config
