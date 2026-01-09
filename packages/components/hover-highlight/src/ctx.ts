export const props = {
  modelValue: {
    type: String,
    default: '',
  },
  delay: {
    type: Number,
    default: 500,
  },
  nodeFadeColor: {
    type: String,
    default: 'rgba(0, 0, 0, 0.1)',
  },
  edgeFadeColor: {
    type: String,
    default: 'rgba(0, 0, 0, 0.05)',
  },
}

export const emits = {
  'update:modelValue': null,
}
