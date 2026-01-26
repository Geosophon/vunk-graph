<script lang="ts">
import { useEdgeReducer, useNodeReducer, useSigma } from '@vunk-graph/composables'
import { defineComponent, onMounted, onUnmounted, watch } from 'vue'
import { emits, props } from './ctx'

export default defineComponent({
  name: 'VkHoverHighlight',
  props,
  emits,
  setup (props, { emit }) {
    const sigma = useSigma()
    const graph = sigma.getGraph()
    const { addMiddleware: addNodeMiddleware, removeMiddleware: removeNodeMiddleware } = useNodeReducer()
    const { addMiddleware: addEdgeMiddleware, removeMiddleware: removeEdgeMiddleware } = useEdgeReducer()

    const nodeMiddleware = (node: string) => {
      const nodeId = props.modelValue
      if (!nodeId)
        return null

      if (node === nodeId) {
        return { zIndex: 3 }
      }
      if (
        graph.hasEdge(node, nodeId)
        || graph.hasEdge(nodeId, node)
      ) {
        return { zIndex: 2 }
      }
      return {
        zIndex: 0,
        label: '',
        color: props.nodeFadeColor,
        highlighted: false,
      }
    }

    const edgeMiddleware = (edge: string) => {
      const nodeId = props.modelValue
      if (!nodeId)
        return null

      const hoveredColor = sigma.getNodeDisplayData(nodeId)?.color || ''
      if (graph.hasExtremity(edge, nodeId)) {
        return { color: hoveredColor, zIndex: 10 }
      }
      return {
        color: props.edgeFadeColor,
        label: '',
        zIndex: 0,
      }
    }

    watch(() => props.modelValue, () => {
      sigma.refresh()
    })

    onMounted(() => {
      addNodeMiddleware(nodeMiddleware)
      addEdgeMiddleware(edgeMiddleware)
    })

    onUnmounted(() => {
      removeNodeMiddleware(nodeMiddleware)
      removeEdgeMiddleware(edgeMiddleware)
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

      removeNodeMiddleware(nodeMiddleware)
      removeEdgeMiddleware(edgeMiddleware)
    })

    return {}
  },
})
</script>

<template>
  <slot></slot>
</template>
