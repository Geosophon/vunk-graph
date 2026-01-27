import type { App } from 'vue'
import VkLabel from './src/index.vue'
import VkLabelView from './src/view.vue'

export { useSegmentRendererContext, SegmentRenderer as VkLabelProvider } from './src/core'

export * as __VkLabel from './src/types'

VkLabel.install = (app: App): void => {
  app.component(VkLabel.name || 'VkLabel', VkLabel)
}
export {
  VkLabel,
  VkLabelView,
}
export default VkLabel
