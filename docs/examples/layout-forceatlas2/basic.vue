<script lang="ts" setup>
import { VkGraph } from '@vunk-graph/components/graph'
import { useLayoutForceatlas2, VkLayoutForceatlas2 } from '@vunk-graph/components/layout-forceatlas2'
import { useGraph } from '@vunk-graph/composables'
import { defineComponent, nextTick, onMounted } from 'vue'

const Initialized = defineComponent({
  setup () {
    const graph = useGraph()
    const { start } = useLayoutForceatlas2()

    onMounted(() => {
      // Add some random nodes
      for (let i = 0; i < 50; i++) {
        graph.addNode(`node-${i}`, {
          label: `Node ${i}`,
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: 5 + Math.random() * 10,
          color: '#5470c6',
        })
      }

      // Add some random edges
      for (let i = 0; i < 50; i++) {
        const source = `node-${Math.floor(Math.random() * 50)}`
        const target = `node-${Math.floor(Math.random() * 50)}`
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
      <VkLayoutForceatlas2>
        <Initialized />
      </VkLayoutForceatlas2>
    </VkGraph>
  </div>
</template>
