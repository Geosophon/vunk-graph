import { App } from 'vue'
import VkGraphViewUi from './src/index.vue'
export * as __VkGraphViewUi from './src/types'

VkGraphViewUi.install = (app: App): void => {
  app.component(VkGraphViewUi.name || 'VkGraphViewUi', VkGraphViewUi)
}
export {
  VkGraphViewUi,
}
export default VkGraphViewUi
