<script setup lang="ts">
import { VkGraph } from '@vunk-graph/components/graph'
import { VkHoverHighlight } from '@vunk-graph/components/hover-highlight'
import { VkSearch } from '@vunk-graph/components/search'
import { useGraph } from '@vunk-graph/composables'
import { defineComponent, onMounted, ref } from 'vue'

const query = ref('')
const hoveredId = ref('')
const Initialized = defineComponent({
  setup () {
    const graph = useGraph()

    onMounted(() => {
      // Create a small network
      graph.addNode('1', { label: 'Apple', x: 0, y: 0, size: 10, color: '#f00' })
      graph.addNode('2', { label: 'Banana', x: 2, y: 2, size: 10, color: '#0f0' })
      graph.addNode('3', { label: 'Cherry', x: 2, y: 0, size: 10, color: '#00f' })
      graph.addNode('4', { label: 'Date', x: 0, y: 2, size: 10, color: '#ff0' })

      graph.addEdge('1', '2', { label: 'A to B', color: '#ccc', size: 2 })
      graph.addEdge('2', '3', { label: 'B to C', color: '#ccc', size: 2 })
      graph.addEdge('3', '4', { label: 'C to D', color: '#ccc', size: 2 })
      graph.addEdge('4', '1', { label: 'D to A', color: '#ccc', size: 2 })
    })

    return () => null
  },
})
</script>

<template>
  <div h-400px border="~ gray-200" relative overflow-hidden>
    <div absolute top-4 left-4 z-100 bg-white p-2 rounded shadow-md>
      <input
        v-model="query"
        placeholder="搜索节点或关系 (如 Apple, A to B)..."
        class="border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:border-blue-500"
        style="width: 250px"
      />
      <div v-if="query" mt-2 text-xs text-gray-500>
        输入 "{{ query }}" 进行高亮搜索
      </div>
    </div>
    <VkGraph>
      <Initialized />
      <VkSearch v-model="query" />
      <VkHoverHighlight
        v-model="hoveredId"
      />
    </VkGraph>
  </div>
</template>
