import { PropType } from 'vue'

export const props = {
  value: {
    type: String,
    required: true as const,
  },
  label: {
    type: String,
    default: '',
  },
  color: {
    type: String,
    default: 'skyblue',
  },

}

export const emits = {
}
