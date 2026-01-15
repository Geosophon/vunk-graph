import type { App } from 'vue'
import VkLinkGuide from './src/index.vue'

export * as __VkLinkGuide from './src/types'

VkLinkGuide.install = (app: App): void => {
  app.component(VkLinkGuide.name || 'VkLinkGuide', VkLinkGuide)
}
export {
  VkLinkGuide,
}
export default VkLinkGuide
