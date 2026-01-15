<script lang="ts" setup>
import { ContextMenuItem } from '@vunk-graph/components/context-menu'
import { VkGraph } from '@vunk-graph/components/graph'
import { VkHoverNode } from '@vunk-graph/components/hover-node'
import { VkLayoutForceatlas2 } from '@vunk-graph/components/layout-forceatlas2'
import { ref } from 'vue'
import Config from '../graph/config.vue'
import LinkGuide from './LinkGuide.vue'

const currentHoverNode = ref('')
const linkingSource = ref('')
const graphRef = ref()

function handleDeleteNode (nodeId: string) {
  if (nodeId && graphRef.value?.graph) {
    graphRef.value.graph.dropNode(nodeId)
  }
}

function handleLinkCreated (to: string) {
  const from = linkingSource.value
  if (from && to && from !== to && graphRef.value?.graph) {
    const graph = graphRef.value.graph
    if (!graph.hasEdge(from, to)) {
      graph.addEdge(from, to, {
        type: 'arrow',
        label: '新关联',
        size: 2,
      })
    }
  }
  linkingSource.value = ''
}
</script>

<template>
  <div h-400px>
    <VkGraph ref="graphRef">
      <VkLayoutForceatlas2>
        <Config></Config>

        <VkHoverNode
          v-model="currentHoverNode"
          :context-menu="true"
        >
          <template #default="{ node }">
            <ContextMenuItem
              @click="linkingSource = node"
            >
              关联节点
            </ContextMenuItem>
            <ContextMenuItem
              @click="handleDeleteNode(node)"
            >
              删除节点
            </ContextMenuItem>
          </template>
        </VkHoverNode>

        <LinkGuide
          v-if="linkingSource"
          :from="linkingSource"
          @link="handleLinkCreated"
          @cancel="linkingSource = ''"
        />
      </VkLayoutForceatlas2>
    </VkGraph>
  </div>
</template>
