import type { App } from 'vue'

import VkHoverEdge from './src/index.vue'

export * as __VkHoverEdge from './src/types'

VkHoverEdge.install = (app: App): void => {
  app.component(VkHoverEdge.name || 'VkHoverEdge', VkHoverEdge)
}
export {
  VkHoverEdge,
}
export default VkHoverEdge
