import type { App } from 'vue'
import { ContextMenuItem } from '@imengyu/vue3-context-menu'

import VkHoverNode from './src/index.vue'

export * as __VkHoverNode from './src/types'

VkHoverNode.install = (app: App): void => {
  app.component(VkHoverNode.name || 'VkHoverNode', VkHoverNode)
}
export {
  ContextMenuItem,
  VkHoverNode,
}
export default VkHoverNode
