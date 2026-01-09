<script lang="ts" setup>
import { useGraph } from '@vunk-graph/components/graph'
import { useLayoutForceatlas2 } from '@vunk-graph/components/layout-forceatlas2'
import { calculateLinkWidth, calculateNodeSize } from '@vunk-graph/shared/graph'
import { nextTick, onMounted } from 'vue'
import { readGraph } from './api'

const graph = useGraph()
const { start } = useLayoutForceatlas2()

const COLORS = [
  '#5470c6',
  '#91cc75',
  '#fac858',
  '#ee6666',
  '#73c0de',
  '#3ba272',
  '#fc8452',
  '#9a60b4',
  '#ea7ccc',
]
const typeColorMap = new Map<string, string>()
let colorIndex = 0

function getColor (type: string) {
  if (!type) {
    return '#ccc'
  }
  if (!typeColorMap.has(type)) {
    typeColorMap.set(type, COLORS[colorIndex % COLORS.length])
    colorIndex++
  }
  return typeColorMap.get(type)
}

onMounted(read)
function read () {
  readGraph().then(({ links, nodes }) => {
    console.debug('Graph data loaded:', { links, nodes })
    const targetWeight: Record<string, number> = {}
    links.forEach((link) => {
      if (!targetWeight[link.target]) {
        targetWeight[link.target] = 0
      }
      targetWeight[link.target] += link.weight

      Promise.resolve().then(() => {
        graph.addEdge(link.source, link.target, {
          size: calculateLinkWidth(link.weight),
          type: 'arrow',
          label: link.to_entity,
        })
      })
    })

    nodes.forEach((node) => {
      graph.addNode(node.id, {
        label: node.name,
        x: Math.random() * 1000,
        y: Math.random() * 1000,
        size: calculateNodeSize(targetWeight[node.id]),
        color: getColor(node.entity_type),
      })
    })

    nextTick(start)
  })
}
</script>

<template>
  <slot></slot>
</template>
