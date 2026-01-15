import type { App } from 'vue'
import VkHoverHighlight from './src/index.vue'

export * as __VkHoverHighlight from './src/types'

VkHoverHighlight.install = (app: App): void => {
  app.component(VkHoverHighlight.name || 'VkHoverHighlight', VkHoverHighlight)
}
export {
  VkHoverHighlight,
}
export default VkHoverHighlight
