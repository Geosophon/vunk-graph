<script lang="ts" setup>
import { VkGraph } from '@vunk-graph/components/graph'
import { VkLabel, VkLabelView } from '@vunk-graph/components/label'
import { useGraph } from '@vunk-graph/composables'
import { defineComponent, onMounted } from 'vue'

const Initialized = defineComponent({
  setup () {
    const graph = useGraph()

    onMounted(() => {
      // Add nodes with different categories
      graph.addNode('1', { label: 'Node A', category: 'A', x: 0, y: 0, size: 15, color: '#5470c6' })
      graph.addNode('2', { label: 'Node B', category: 'B', x: 1, y: 1, size: 15, color: '#91cc75' })
      graph.addNode('3', { label: 'Node A2', category: 'A', x: 0, y: 1, size: 15, color: '#5470c6' })
    })

    return () => null
  },
})
</script>

<template>
  <div h-400px border="~ gray-200" relative>
    <VkGraph>
      <!-- 定义标签 -->
      <VkLabel value="A" label="类型 A" color="#5470c6" />
      <VkLabel value="B" label="类型 B" color="#91cc75" />

      <Initialized />

      <!-- 显示标签视图并指定过滤字段 -->
      <div absolute top-4 right-4 bg-white p-2 shadow-sm border="~ gray-100">
        <VkLabelView filter-key="category" />
      </div>
    </VkGraph>
  </div>
</template>
