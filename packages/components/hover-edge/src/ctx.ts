export const props = {
  /**
   * 当前高亮的边 ID。支持 v-model。
   */
  modelValue: {
    type: String,
    default: '',
  },
  /**
   * 鼠标悬浮触发高亮的延迟时间 (ms)
   */
  delay: {
    type: Number,
    default: 0,
  },
  /**
   * 悬浮时高亮显示时的颜色
   */
  activeColor: {
    type: String,
    default: '#409EFF',
  },
}

export const emits = {
  'update:modelValue': null,
}
