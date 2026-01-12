<script lang="ts" setup>
import { VkGraph } from '@vunk-graph/components/graph'
import { useLayoutForceatlas2, VkLayoutForceatlas2 } from '@vunk-graph/components/layout-forceatlas2'
import { useGraph } from '@vunk-graph/composables'
import { defineComponent, nextTick, onMounted } from 'vue'

const settings = {
  gravity: 1,
  scalingRatio: 10,
}

const Initialized = defineComponent({
  setup () {
    const graph = useGraph()
    const { start } = useLayoutForceatlas2()

    onMounted(() => {
      // Add some random nodes
      for (let i = 0; i < 30; i++) {
        graph.addNode(`node-${i}`, {
          label: `Node ${i}`,
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: 10,
          color: '#91cc75',
        })
      }

      // Add some random edges
      for (let i = 0; i < 30; i++) {
        const source = `node-${Math.floor(Math.random() * 30)}`
        const target = `node-${Math.floor(Math.random() * 30)}`
        if (source !== target && !graph.hasEdge(source, target)) {
          graph.addEdge(source, target, {
            size: 1,
            color: '#ccc',
          })
        }
      }

      nextTick(() => {
        start()
      })
    })

    return () => null
  },
})
</script>

<template>
  <div h-400px border="~ gray-200">
    <VkGraph>
      <VkLayoutForceatlas2 :settings="settings">
        <Initialized />
      </VkLayoutForceatlas2>
    </VkGraph>
  </div>
</template>
