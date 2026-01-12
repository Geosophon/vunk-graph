<script lang="ts" setup>
import { VkGraph } from '@vunk-graph/components/graph'
import { VkHoverHighlight } from '@vunk-graph/components/hover-highlight'
import { useGraph } from '@vunk-graph/composables'
import { defineComponent, onMounted, ref } from 'vue'

const currentHover = ref('')

const Initialized = defineComponent({
  setup () {
    const graph = useGraph()

    onMounted(() => {
      graph.addNode('1', { label: 'Center', x: 0, y: 0, size: 20, color: '#ee6666' })
      for (let i = 2; i <= 6; i++) {
        graph.addNode(`${i}`, {
          label: `Node ${i}`,
          x: Math.cos(i) * 2,
          y: Math.sin(i) * 2,
          size: 10,
          color: '#5470c6',
        })
        graph.addEdge('1', `${i}`, { size: 2, color: '#ccc' })
      }
    })

    return () => null
  },
})
</script>

<template>
  <div h-400px border="~ gray-200" relative>
    <div absolute top-2 left-2 z-1 bg-white px-2 py-1 shadow-sm text-sm>
      当前高亮: {{ currentHover || '无' }}
    </div>
    <VkGraph>
      <VkHoverHighlight v-model="currentHover" />
      <Initialized />
    </VkGraph>
  </div>
</template>
