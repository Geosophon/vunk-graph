import type { App } from 'vue'
import VkLayoutForceatlas2 from './src/index.vue'

export * as __VkLayoutForceatlas2 from './src/types'
export { useLayoutForceatlas2 } from './src/use'

VkLayoutForceatlas2.install = (app: App): void => {
  app.component(VkLayoutForceatlas2.name || 'VkLayoutForceatlas2', VkLayoutForceatlas2)
}
export {
  VkLayoutForceatlas2,
}
export default VkLayoutForceatlas2
