// 由 docs/scripts/gen-demo-registry.mjs 生成，勿手改。
// 作为 vike-vue-content 的 `virtual:vvc-demos` 替代：发布包的虚拟模块在依赖预构建
// 阶段会被解析成空对象，导致 `:::demo` 预览整块不渲染；这里用显式 import map 顶上。
import type { Component } from 'vue'

export const demosByDir: Record<string, Record<string, () => Promise<Component>>> = {
  examples: {
    'context-menu-stage/basic.vue': () => import('#e/context-menu-stage/basic.vue'),
    'context-menu-stage/test.vue': () => import('#e/context-menu-stage/test.vue'),
    'graph-view-ui/basic.vue': () => import('#e/graph-view-ui/basic.vue'),
    'graph/basic.vue': () => import('#e/graph/basic.vue'),
    'graph/config.vue': () => import('#e/graph/config.vue'),
    'graph/simple.vue': () => import('#e/graph/simple.vue'),
    'hover-edge/basic.vue': () => import('#e/hover-edge/basic.vue'),
    'hover-highlight/basic.vue': () => import('#e/hover-highlight/basic.vue'),
    'hover-node/LinkGuide.vue': () => import('#e/hover-node/LinkGuide.vue'),
    'hover-node/basic.vue': () => import('#e/hover-node/basic.vue'),
    'label/basic.vue': () => import('#e/label/basic.vue'),
    'label/config.vue': () => import('#e/label/config.vue'),
    'label/simple.vue': () => import('#e/label/simple.vue'),
    'layout-forceatlas2/basic.vue': () => import('#e/layout-forceatlas2/basic.vue'),
    'layout-forceatlas2/settings.vue': () => import('#e/layout-forceatlas2/settings.vue'),
    'link-guide/basic.vue': () => import('#e/link-guide/basic.vue'),
    'popup/basic.vue': () => import('#e/popup/basic.vue'),
    'popup/edge.vue': () => import('#e/popup/edge.vue'),
    'search/SearchController.vue': () => import('#e/search/SearchController.vue'),
    'search/basic.vue': () => import('#e/search/basic.vue'),
    'search/initialized.vue': () => import('#e/search/initialized.vue'),
  },
}
