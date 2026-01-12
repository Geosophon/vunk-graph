import type { Ref } from 'vue'
import { computed, ref } from 'vue'

export interface LabelItem {
  value: string
  color: string
  label: string
}

export function useLabelManager (options: {
  colors?: string[]
} = {}) {
  const colors = options.colors || [
    '#5B8FF9',
    '#61DDAA',
    '#65789B',
    '#F6BD16',
    '#7262FD',
    '#78D3F8',
    '#9661BC',
    '#F6903D',
    '#008685',
    '#F08BB4',
  ]
  let colorIndex = 0
  const typeColorMap = new Map<string, string>()

  const labelOptions = ref([]) as Ref<LabelItem[]>
  const labelMap = computed(() => {
    return labelOptions.value.reduce((acc, item) => {
      acc[item.value] = item
      return acc
    }, {} as Record<string, LabelItem>)
  })

  const addLabel = (id: string, options: {
    label?: string
    color?: string
  } = {}) => {
    if (labelMap.value[id]) {
      return
    }

    const label = options.label || id
    let color = options.color
    if (!color) {
      if (typeColorMap.has(id)) {
        color = typeColorMap.get(id)!
      }
      else {
        color = colors[colorIndex % colors.length]
        typeColorMap.set(id, color)
        colorIndex++
      }
    }

    labelOptions.value.push({
      value: id,
      label,
      color,
    })
  }

  return {
    labelOptions,
    labelMap,
    addLabel,
  }
}
