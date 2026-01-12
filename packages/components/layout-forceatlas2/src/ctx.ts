import type { ForceAtlas2Settings } from 'graphology-layout-forceatlas2'
import type { PropType } from 'vue'

export const props = {
  settings: {
    type: Object as PropType<ForceAtlas2Settings>,
    default: () => ({}),
  },
}

export const emits = {
}
