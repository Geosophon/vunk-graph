<script lang="ts" setup>
import { useGraph } from '@vunk-graph/components/graph'
import { VkLabel, VkLabelView } from '@vunk-graph/components/label'
import { useLayoutForceatlas2 } from '@vunk-graph/components/layout-forceatlas2'
import { calculateLinkWidth, calculateNodeSize } from '@vunk-graph/shared/graph'
import { nextTick, onMounted } from 'vue'
import { readGraph } from './api'
import { useLabelManager } from './useLabelManager'

const colors = [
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

const graph = useGraph()
const { start } = useLayoutForceatlas2()
const { addLabel, labelMap, labelOptions } = useLabelManager({
  colors,
})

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
      // Register label
      node.entity_type && addLabel(node.entity_type)

      graph.addNode(node.id, {
        label: node.name,
        x: Math.random() * 1000,
        y: Math.random() * 1000,
        size: calculateNodeSize(targetWeight[node.id]),
        entity_type: node.entity_type,
        color: labelMap.value[node.entity_type]?.color
          ?? '#ccc',
      })
    })

    nextTick(start)
  })
}
</script>

<template>
  <VkLabel
    v-for="item in labelOptions"
    :key="item.value"
    :color="item.color"
    :value="item.value"
    :label="item.label"
  ></VkLabel>

  <div class="page-label-x">
    <VkLabelView filter-key="entity_type"></VkLabelView>
  </div>
</template>

<style>
.page-label-x{
  position: absolute;
  top: 20px;
  right: 20px;
  background-color: var(--el-fill-color-light);
  padding: 0 1em;
}
</style>
