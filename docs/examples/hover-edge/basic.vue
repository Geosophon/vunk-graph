<script lang="ts" setup>
import type { MenuOptions } from '@imengyu/vue3-context-menu'
import type { __VkHoverEdge } from '@vunk-graph/components/hover-edge'
import { ContextMenu, ContextMenuItem } from '@imengyu/vue3-context-menu'
import { VkGraph } from '@vunk-graph/components/graph'
import { VkHoverEdge } from '@vunk-graph/components/hover-edge'
import { VkHoverHighlight } from '@vunk-graph/components/hover-highlight'
import { VkLayoutForceatlas2 } from '@vunk-graph/components/layout-forceatlas2'
import { reactive, ref } from 'vue'
import Config from '../graph/config.vue'
import '@imengyu/vue3-context-menu/lib/vue3-context-menu.css'

const currentHoverEdge = ref('')
const currentHoverNode = ref('')
const graphRef = ref()

const contextmenuState = reactive({
  show: false,
  options: {
    x: 0,
    y: 0,
  } as MenuOptions,
  currentEdge: '',
})

function rightClick (e: __VkHoverEdge.RightClickEvent) {
  const { original, edge } = e
  original.preventDefault()
  contextmenuState.show = true
  contextmenuState.options.x = original.x
  contextmenuState.options.y = original.y
  contextmenuState.currentEdge = edge
}

function handleDeleteEdge () {
  if (contextmenuState.currentEdge && graphRef.value?.graph) {
    graphRef.value.graph.dropEdge(contextmenuState.currentEdge)
    contextmenuState.currentEdge = ''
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
          @right-click="rightClick"
        ></VkHoverEdge>
        <VkHoverHighlight
          v-model="currentHoverNode"
        ></VkHoverHighlight>
      </VkLayoutForceatlas2>
    </VkGraph>
    <div mt-2>
      Hovered Edge ID: {{ currentHoverEdge || 'None' }}
    </div>

    <ContextMenu
      v-model:show="contextmenuState.show"
      :options="contextmenuState.options"
    >
      <ContextMenuItem @click="handleDeleteEdge">
        删除边
      </ContextMenuItem>
    </ContextMenu>
  </div>
</template>
