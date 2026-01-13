import type { App } from 'vue'
import { ContextMenuItem } from '@imengyu/vue3-context-menu'

import VkHoverEdge from './src/index.vue'

export * as __VkHoverEdge from './src/types'

VkHoverEdge.install = (app: App): void => {
  app.component(VkHoverEdge.name || 'VkHoverEdge', VkHoverEdge)
}
export {
  ContextMenuItem,
  VkHoverEdge,
}
export default VkHoverEdge
