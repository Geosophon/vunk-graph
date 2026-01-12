export const props = {
  /**
   * 当前高亮的节点 ID。支持 v-model。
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
    default: 500,
  },
  /**
   * 非高亮节点在淡出时的颜色（通常为带透明度的背景色）
   */
  nodeFadeColor: {
    type: String,
    default: 'rgba(0, 0, 0, 0.1)',
  },
  /**
   * 非高亮边在淡出时的颜色
   */
  edgeFadeColor: {
    type: String,
    default: 'rgba(0, 0, 0, 0.05)',
  },
}

export const emits = {
  'update:modelValue': null,
}
