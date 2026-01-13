import type { App } from 'vue'
import VkSearch from './src/index.vue'

export * as __VkSearch from './src/types'

VkSearch.install = (app: App): void => {
  app.component(VkSearch.name || 'VkSearch', VkSearch)
}
export {
  VkSearch,
}
export default VkSearch
