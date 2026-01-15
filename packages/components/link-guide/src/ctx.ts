import type { PropType } from 'vue'

export const props = {
  from: {
    type: String as PropType<string>,
    required: true,
  },
}

export const emits = {
  link: (_to: string) => true,
  cancel: null,
}
