import { PropType } from 'vue'

export const props = {
  /**
   * 标签的值，通常对应节点数据中的某个字段值
   */
  value: {
    type: String,
    required: true as const,
  },
  /**
   * 标签显示的文本
   */
  label: {
    type: String,
    default: '',
  },
  /**
   * 标签的颜色
   */
  color: {
    type: String,
    default: 'skyblue',
  },

}

export const emits = {
}
