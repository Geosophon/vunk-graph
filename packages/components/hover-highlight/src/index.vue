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

    let oldNodeReducer: any = null
    let oldEdgeReducer: any = null
    let isApplied = false

    watch(() => props.modelValue, (nodeId) => {
      if (nodeId) {
        if (!isApplied) {
          oldNodeReducer = sigma.getSetting('nodeReducer')
          oldEdgeReducer = sigma.getSetting('edgeReducer')
          isApplied = true
        }

        const hoveredColor = sigma.getNodeDisplayData(nodeId)?.color || ''
        sigma.setSetting('nodeReducer', (node, data) => {
          const baseData = oldNodeReducer ? oldNodeReducer(node, data) : data
          if (node === nodeId) {
            return { ...baseData, zIndex: 3 }
          }
          if (
            graph.hasEdge(node, nodeId)
            || graph.hasEdge(nodeId, node)
          ) {
            return { ...baseData, zIndex: 2 }
          }
          return {
            ...baseData,
            zIndex: 0,
            label: '',
            color: props.nodeFadeColor,
            highlighted: false,
          }
        })

        sigma.setSetting('edgeReducer', (edge, data) => {
          const baseData = oldEdgeReducer ? oldEdgeReducer(edge, data) : data
          if (graph.hasExtremity(edge, nodeId)) {
            return { ...baseData, color: hoveredColor, zIndex: 10 }
          }
          return {
            ...baseData,
            color: props.edgeFadeColor,
            label: '',
            zIndex: 0,
          }
        })
      }
      else {
        if (isApplied) {
          sigma.setSetting('nodeReducer', oldNodeReducer)
          sigma.setSetting('edgeReducer', oldEdgeReducer)
          isApplied = false
        }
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

      if (isApplied) {
        sigma.setSetting('nodeReducer', oldNodeReducer)
        sigma.setSetting('edgeReducer', oldEdgeReducer)
      }
    })

    return {}
  },
})
</script>

<template>
  <slot></slot>
</template>
