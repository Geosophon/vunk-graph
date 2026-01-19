<script lang="ts" setup>
import { VkGraph } from '@vunk-graph/components/graph'
import { useLayoutForceatlas2, VkLayoutForceatlas2 } from '@vunk-graph/components/layout-forceatlas2'
import { VkPopup } from '@vunk-graph/components/popup'
import { useGraph } from '@vunk-graph/composables'
import { defineComponent, nextTick, onMounted, ref } from 'vue'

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

      nextTick(start)
    })

    return () => null
  },
})

const visible = ref(false)
</script>

<template>
  <div h-400px border="~ gray-200">
    <VkGraph>
      <VkLayoutForceatlas2>
        <Initialized />
      </VkLayoutForceatlas2>

      <VkPopup
        v-model="visible"
        class="w-100px whitespace-normal"
      >
        <template #default="{ node, attributes }">
          {{ node }} - {{ attributes }}
        </template>
      </VkPopup>
    </VkGraph>
  </div>
</template>
