import type { PropType } from 'vue'

export const props = {
  /**
   * 图表内的坐标点 [x, y]
   */
  coordinates: {
    type: Array as PropType<number[]>,
    default: () => [0, 0],
  },
}

export const emits = {
}
