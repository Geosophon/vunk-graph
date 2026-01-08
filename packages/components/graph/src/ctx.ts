import type { PropType } from 'vue'
import type { DefaultOptions } from './types'

export const props = {
  defaultOptions: {
    type: Object as PropType<DefaultOptions>,
    default: () => ({}),
  },
}

export const emits = {

}
