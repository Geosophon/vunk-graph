<script lang="ts" setup>
import { useGraph } from '@vunk-graph/components/graph'
import forceAtlas2 from 'graphology-layout-forceatlas2'
import FA2Layout from 'graphology-layout-forceatlas2/worker'
import { onMounted, onUnmounted } from 'vue'
import { readGraph } from './api'

const graph = useGraph()

// graph.addNode('1', { label: 'Node 1', x: 0, y: 0, size: 10, color: 'blue' })
// graph.addNode('2', { label: 'Node 2', x: 1, y: 1, size: 20, color: 'red' })
// graph.addEdge('1', '2', { size: 5, color: 'purple' })

let fa2Layout: FA2Layout | null = null

onMounted(read)
function read () {
  readGraph().then(({ links, nodes }) => {
    nodes.forEach((node) => {
      graph.addNode(node.id, {
        label: node.name,
        x: Math.random() * 100, // FA2 needs initial positions
        y: Math.random() * 100,
        size: 10,
      })
    })
    links.forEach((link) => {
      graph.addEdge(link.source, link.target, {
        size: link.weight,
      })
    })

    // graph.nodes().forEach((node, i) => {
    //   const angle = (i * 2 * Math.PI) / graph.order
    //   graph.setNodeAttribute(node, 'x', 10 * Math.cos(angle))
    //   graph.setNodeAttribute(node, 'y', 10 * Math.sin(angle))
    // })

    // Initialize the layout
    const sensibleSettings = forceAtlas2.inferSettings(graph)
    fa2Layout = new FA2Layout(graph, {
      settings: sensibleSettings,
    })
    fa2Layout.start()
  })
}

onUnmounted(() => {
  if (fa2Layout) {
    fa2Layout.stop()
    fa2Layout.kill()
  }
})
</script>

<template>
  <slot></slot>
</template>
