<script lang="ts">
import type { AnyFunc } from '@vunk/shared'
import { useSigma } from '@vunk-graph/composables'
import { defineComponent, onUnmounted, ref, watch } from 'vue'
import { emits, props } from './ctx'

export default defineComponent({
  name: 'VkSearch',
  props,
  emits,
  setup (props, { emit }) {
    const sigma = useSigma()
    const graph = sigma.getGraph()

    const matchedNodes = ref<string[]>([])
    const matchedEdges = ref<string[]>([])

    let oldNodeReducer: AnyFunc | null = null
    let oldEdgeReducer: AnyFunc | null = null
    let isApplied = false

    const applyHighlights = () => {
      if (!props.autoHighlight || (matchedNodes.value.length === 0 && matchedEdges.value.length === 0)) {
        if (isApplied) {
          sigma.setSetting('nodeReducer', oldNodeReducer)
          sigma.setSetting('edgeReducer', oldEdgeReducer)
          isApplied = false
        }
        return
      }

      if (!isApplied) {
        oldNodeReducer = sigma.getSetting('nodeReducer')
        oldEdgeReducer = sigma.getSetting('edgeReducer')
        isApplied = true
      }

      const nodesToHighlight = new Set(matchedNodes.value)
      const edgesToHighlight = new Set(matchedEdges.value)

      // Collect neighbors of matched nodes and edges connected to them
      const neighborsOfMatchedNodes = new Set<string>()
      const edgesConnectedToMatchedNodes = new Set<string>()

      matchedNodes.value.forEach((nodeId) => {
        graph.forEachNeighbor(nodeId, (neighbor) => {
          neighborsOfMatchedNodes.add(neighbor)
        })
        graph.forEachEdge(nodeId, (edge) => {
          edgesConnectedToMatchedNodes.add(edge)
        })
      })

      // Collect extremities of matched edges
      const extremitiesOfMatchedEdges = new Set<string>()
      matchedEdges.value.forEach((edgeId) => {
        extremitiesOfMatchedEdges.add(graph.source(edgeId))
        extremitiesOfMatchedEdges.add(graph.target(edgeId))
      })

      sigma.setSetting('nodeReducer', (node, data) => {
        const baseData = oldNodeReducer ? oldNodeReducer(node, data) : data
        if (nodesToHighlight.has(node) || extremitiesOfMatchedEdges.has(node)) {
          return { ...baseData, zIndex: 3 }
        }
        if (neighborsOfMatchedNodes.has(node)) {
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
        if (edgesToHighlight.has(edge) || edgesConnectedToMatchedNodes.has(edge)) {
          return { ...baseData, zIndex: 10 }
        }

        return {
          ...baseData,
          color: props.edgeFadeColor,
          label: '',
          zIndex: 0,
        }
      })
    }

    watch(() => props.modelValue, (query) => {
      const nodes: string[] = []
      const edges: string[] = []

      if (query) {
        graph.forEachNode((node, attrs) => {
          if (props.nodeFilter(node, attrs, query)) {
            nodes.push(node)
          }
        })
        graph.forEachEdge((edge, attrs) => {
          if (props.edgeFilter(edge, attrs, query)) {
            edges.push(edge)
          }
        })
      }

      matchedNodes.value = nodes
      matchedEdges.value = edges

      emit('search', { nodes, edges })
      applyHighlights()
    }, { immediate: true })

    watch(() => props.autoHighlight, applyHighlights)

    onUnmounted(() => {
      if (isApplied) {
        sigma.setSetting('nodeReducer', oldNodeReducer)
        sigma.setSetting('edgeReducer', oldEdgeReducer)
      }
    })

    return {
      matchedNodes,
      matchedEdges,
    }
  },
})
</script>

<template>
  <slot v-bind="{ matchedNodes, matchedEdges }"></slot>
</template>
