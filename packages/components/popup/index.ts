import type { App } from 'vue'
import VkPopup from './src/index.vue'
import VkPopupProvider from './src/provider.vue'

export * as __VkPopup from './src/types'

VkPopup.install = (app: App): void => {
  app.component(VkPopup.name || 'VkPopup', VkPopup)
}
export {
  VkPopup,
  VkPopupProvider,
}
export default VkPopup
