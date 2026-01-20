import type { PropType } from 'vue'

export const props = {

  /**
   * 当前激活的node或edge
   */
  modelValue: {
    type: String,
    default: undefined,
  },

  /**
   * 触发方式
   */
  trigger: {
    type: String as PropType<'hover' | 'click' | 'none'>,
    default: 'click',
  },
}

export const emits = {
  'update:modelValue': null,
}
