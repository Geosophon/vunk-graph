import type { PropType } from 'vue'

export const props = {
  /**
   * 是否显示右键菜单。支持 v-model。
   */
  modelValue: {
    type: Boolean,
    default: undefined,
  },
}

export const emits = {
  'update:modelValue': (val: boolean) => typeof val === 'boolean',
  'rightClick': (e: { original: MouseEvent }) => !!e,
}
