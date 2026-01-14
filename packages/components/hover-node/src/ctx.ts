import type { RightClickEvent } from './types'

export const props = {

  /**
   * 是否启用右键菜单功能
   */
  contextMenu: {
    type: Boolean,
    default: false,
  },

  /**
   * 当前悬浮的节点 ID。支持 v-model。
   */
  modelValue: {
    type: String,
    default: '',
  },
  /**
   * 移除时的延迟时间 (ms)
   */
  leaveDelay: {
    type: Number,
    default: 100,
  },

  /**
   * 进入时的延迟时间 (ms)
   */
  enterDelay: {
    type: Number,
    default: 0,
  },
}

export const emits = {
  'update:modelValue': null,
  'rightClick': (e: RightClickEvent) => e,
}
