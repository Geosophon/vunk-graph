import type { PropType } from 'vue'
import type { DefaultOptions } from './types'

export const props = {
  /**
   * Sigma.js 的初始化配置项
   */
  defaultOptions: {
    type: Object as PropType<DefaultOptions>,
    default: () => ({}),
  },
}

export const emits = {

}
