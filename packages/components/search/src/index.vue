<script lang="ts">
import type { AnyFunc } from '@vunk/shared'
import type { Suggestion } from './types'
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
    const suggestions = ref<Suggestion[]>([])
    const neighborNodes = ref<string[]>([])
    const neighborEdges = ref<string[]>([])
    const edgeExtremities = ref<string[]>([])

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
      const neighborsSet = new Set(neighborNodes.value)
      const connectedEdgesSet = new Set(neighborEdges.value)
      const extremitiesOfMatchedEdges = new Set(edgeExtremities.value)

      sigma.setSetting('nodeReducer', (node, data) => {
        const baseData = oldNodeReducer ? oldNodeReducer(node, data) : data
        if (nodesToHighlight.has(node) || extremitiesOfMatchedEdges.has(node)) {
          return { ...baseData, zIndex: 3 }
        }
        if (neighborsSet.has(node)) {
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
        if (edgesToHighlight.has(edge) || connectedEdgesSet.has(edge)) {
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
      const list: Suggestion[] = []

      if (query) {
        graph.forEachNode((node, attrs) => {
          if (props.nodeFilter(node, attrs, query)) {
            nodes.push(node)
            list.push({
              id: node,
              label: attrs.label || node,
              type: 'node',
              attributes: attrs,
            })
          }
        })
        graph.forEachEdge((edge, attrs) => {
          if (props.edgeFilter(edge, attrs, query)) {
            edges.push(edge)
            list.push({
              id: edge,
              label: attrs.label || edge,
              type: 'edge',
              attributes: attrs,
            })
          }
        })
      }

      matchedNodes.value = nodes
      matchedEdges.value = edges
      suggestions.value = list

      // Collect neighbors of matched nodes and edges connected to them
      const nNodes = new Set<string>()
      const nEdges = new Set<string>()

      nodes.forEach((nodeId) => {
        graph.forEachNeighbor(nodeId, (neighbor) => {
          nNodes.add(neighbor)
        })
        graph.forEachEdge(nodeId, (edge) => {
          nEdges.add(edge)
        })
      })

      neighborNodes.value = Array.from(nNodes)
      neighborEdges.value = Array.from(nEdges)

      // extremities of matched edges
      const extremities = new Set<string>()
      edges.forEach((edgeId) => {
        extremities.add(graph.source(edgeId))
        extremities.add(graph.target(edgeId))
      })
      edgeExtremities.value = Array.from(extremities)
      applyHighlights()
      emit('search', {
        matchedNodes: nodes,
        matchedEdges: edges,
        suggestions: list,
        neighborNodes: neighborNodes.value,
        neighborEdges: neighborEdges.value,
        edgeExtremities: edgeExtremities.value,
      })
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
      suggestions,
      neighborNodes,
      neighborEdges,
      edgeExtremities,
    }
  },
})
</script>

<template>
  <slot v-bind="{ matchedNodes, matchedEdges, suggestions, neighborNodes, neighborEdges, edgeExtremities }"></slot>
</template>
