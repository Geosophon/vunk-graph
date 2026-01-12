import { PropType } from 'vue'

export const props = {
  modelValue: {
    type: Boolean,
    default: false,
  },
  /**
   * @description 是否显示关闭按钮
   */
  closeable: {
    type: Boolean,
    default: false,
  },
}

export const emits = {
  'update:modelValue': null,
}
