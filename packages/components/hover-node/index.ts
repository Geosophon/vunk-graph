import type { App } from 'vue'

import VkHoverNode from './src/index.vue'

export * as __VkHoverNode from './src/types'

VkHoverNode.install = (app: App): void => {
  app.component(VkHoverNode.name || 'VkHoverNode', VkHoverNode)
}
export {
  VkHoverNode,
}
export default VkHoverNode
