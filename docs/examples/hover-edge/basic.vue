<script lang="ts" setup>
import { ContextMenuItem } from '@vunk-graph/components/context-menu'
import { VkGraph } from '@vunk-graph/components/graph'
import { VkHoverEdge } from '@vunk-graph/components/hover-edge'
import { VkHoverHighlight } from '@vunk-graph/components/hover-highlight'
import { VkLayoutForceatlas2 } from '@vunk-graph/components/layout-forceatlas2'
import { ref } from 'vue'
import Config from '../graph/config.vue'

const currentHoverEdge = ref('')
const currentHoverNode = ref('')
const graphRef = ref()

function handleDeleteEdge (edgeId: string) {
  console.log('删除边', edgeId, graphRef.value)
  if (edgeId && graphRef.value?.graph) {
    graphRef.value.graph.dropEdge(edgeId)
  }
}
</script>

<template>
  <div h-400px>
    <VkGraph ref="graphRef">
      <VkLayoutForceatlas2>
        <Config></Config>

        <VkHoverEdge
          v-model="currentHoverEdge"
          :context-menu="true"
        >
          <template #default="{ edge }">
            <ContextMenuItem
              @click="handleDeleteEdge(edge)"
            >
              删除边
            </ContextMenuItem>
          </template>
        </VkHoverEdge>

        <VkHoverHighlight
          v-model="currentHoverNode"
        ></VkHoverHighlight>
      </VkLayoutForceatlas2>
    </VkGraph>
  </div>
</template>
