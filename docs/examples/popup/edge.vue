<script lang="ts" setup>
import { useElementHover } from '@vueuse/core'
import { VkGraph } from '@vunk-graph/components/graph'
import { VkHoverEdge } from '@vunk-graph/components/hover-edge'
import { VkPopupEdge } from '@vunk-graph/components/popup'
import { useGraph } from '@vunk-graph/composables'

import { defineComponent, onMounted, ref, watchEffect } from 'vue'

const SimpleData = defineComponent({
  setup () {
    const graph = useGraph()

    onMounted(() => {
      graph.addNode('1', { label: 'Node 1', x: 0, y: 0, size: 10, color: '#5470c6' })
      graph.addNode('2', { label: 'Node 2', x: 100, y: 100, size: 10, color: '#91cc75' })
      graph.addEdge('1', '2', { size: 5, color: '#ccc', label: 'Edge 1-2' })
    })

    return () => null
  },
})

const elRef = ref()
const isHover = useElementHover(elRef, {
  delayLeave: 600,
})
const current = ref('')
watchEffect(() => {
  !isHover.value && (current.value = '')
})
</script>

<template>
  <div h-400px border="~ gray-200">
    <VkGraph>
      <SimpleData />

      <VkHoverEdge
        v-model="current"
        :leave-delay="600"
        :before-leave="() => !isHover"
      ></VkHoverEdge>

      <VkPopupEdge
        :model-value="current"
        trigger="none"
      >
        <template #default="{ edge, attributes }">
          <div ref="elRef" p-2 bg-white border="~ gray-200" rounded shadow>
            <div font-bold mb-1>
              Edge Info {{ isHover }}
            </div>
            <div>ID: {{ edge }}</div>
            <div>Label: {{ attributes.label }}</div>
          </div>
        </template>
      </VkPopupEdge>
    </VkGraph>
  </div>
</template>
