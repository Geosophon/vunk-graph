<script lang="ts" setup>
import { VkGraph } from '@vunk-graph/components/graph'
import { VkPopup } from '@vunk-graph/components/popup'
import { useGraph } from '@vunk-graph/composables'

import { defineComponent, onMounted, ref } from 'vue'

const SimpleData = defineComponent({
  setup () {
    const graph = useGraph()

    onMounted(() => {
      graph.addNode('1', { label: 'Node 1', x: 0, y: 0, size: 10, color: '#5470c6' })
      graph.addNode('2', { label: 'Node 2', x: 1, y: 1, size: 10, color: '#91cc75' })
      graph.addEdge('1', '2', { size: 2, color: '#ccc' })
    })

    return () => null
  },
})

const visible = ref(true)
</script>

<template>
  <div h-400px border="~ gray-200">
    <VkGraph>
      <SimpleData />

      <VkPopup v-model="visible">
        3213213
      </VkPopup>
    </VkGraph>
  </div>
</template>
