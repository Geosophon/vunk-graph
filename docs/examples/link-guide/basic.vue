<script lang="ts" setup>
import { VkGraph } from '@vunk-graph/components/graph'
import { VkLinkGuide } from '@vunk-graph/components/link-guide'
import { useGraph } from '@vunk-graph/composables'
import { defineComponent, onMounted, ref } from 'vue'

const sourceNode = ref('')

const GraphData = defineComponent({
  setup () {
    const graph = useGraph()

    onMounted(() => {
      graph.addNode('1', { label: 'Node 1', x: 0, y: 0, size: 10, color: '#5470c6' })
      graph.addNode('2', { label: 'Node 2', x: 1, y: 1, size: 10, color: '#91cc75' })
      graph.addNode('3', { label: 'Node 3', x: 1, y: -1, size: 10, color: '#fac858' })
    })

    return () => null
  },
})

function onLink (to: string) {
  alert(`Link from ${sourceNode.value} to ${to}`)
  sourceNode.value = ''
}

function onCancel () {
  sourceNode.value = ''
}
</script>

<template>
  <div h-400px border="~ gray-200" relative>
    <div absolute top-2 left-2 z-10>
      <button
        px-2 py-1 bg-blue-500 text-white rounded
        @click="sourceNode = '1'"
      >
        Start linking from Node 1
      </button>
    </div>

    <VkGraph>
      <GraphData />
      <VkLinkGuide
        v-if="sourceNode"
        :from="sourceNode"
        @link="onLink"
        @cancel="onCancel"
      />
    </VkGraph>
  </div>
</template>
