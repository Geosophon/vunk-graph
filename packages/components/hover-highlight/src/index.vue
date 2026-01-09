<script lang="ts">
import { useSigma } from '@vunk-graph/composables'
import { defineComponent, onMounted, onUnmounted, watch } from 'vue'
import { emits, props } from './ctx'

export default defineComponent({
  name: 'VkHoverHighlight',
  props,
  emits,
  setup (props, { emit }) {
    const sigma = useSigma()
    const graph = sigma.getGraph()

    watch(() => props.modelValue, (nodeId) => {
      if (nodeId) {
        const hoveredColor = sigma.getNodeDisplayData(nodeId)?.color || ''
        sigma.setSetting('nodeReducer', (node, data) => {
          if (node === nodeId) {
            return { ...data, zIndex: 3 }
          }
          if (
            graph.hasEdge(node, nodeId)
            || graph.hasEdge(nodeId, node)
          ) {
            return { ...data, zIndex: 2 }
          }
          return {
            ...data,
            zIndex: 0,
            label: '',
            color: props.nodeFadeColor,
            highlighted: false,
          }
        })

        sigma.setSetting('edgeReducer', (edge, data) => {
          if (graph.hasExtremity(edge, nodeId)) {
            return { ...data, color: hoveredColor, zIndex: 10 }
          }
          return {
            ...data,
            color: props.edgeFadeColor,
            label: '',
            zIndex: 0,
          }
        })
      }
      else {
        sigma.setSetting('nodeReducer', null)
        sigma.setSetting('edgeReducer', null)
      }
    })

    let timer: any = null
    const enterHandler = ({ node }: { node: string }) => {
      timer = setTimeout(() => {
        emit('update:modelValue', node)
      }, props.delay)
    }
    const leaveHandler = () => {
      clearTimeout(timer)
      emit('update:modelValue', '')
    }
    onMounted(() => {
      sigma.on('enterNode', enterHandler)
      sigma.on('leaveNode', leaveHandler)
    })
    onUnmounted(() => {
      clearTimeout(timer)
      sigma.off('enterNode', enterHandler)
      sigma.off('leaveNode', leaveHandler)
    })

    return {}
  },
})
</script>

<template>
  <slot></slot>
</template>
