import type { AnyFunc } from '@vunk/shared'
import type { PropType } from 'vue'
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
   * 关闭菜单时是否销毁菜单实例
   */
  contextMenuDestroyOnClose: {
    type: Boolean,
    default: true,
  },

  /**
   * 当前高亮的边 ID。支持 v-model。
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

  /**
   * 悬浮时高亮显示时的颜色
   */
  activeColor: {
    type: String,
    default: '#409EFF',
  },

  /**
   * before leave 当返回 false 时阻止隐藏
   */
  beforeLeave: {
    type: Function as PropType<AnyFunc>,
    default: undefined,
  },
}

export const emits = {
  'update:modelValue': null,
  'rightClick': (e: RightClickEvent) => e,
}
