<script lang="ts" setup>
import type { __VkHoverEdge } from '@vunk-graph/components/hover-edge'
import { VkGraph } from '@vunk-graph/components/graph'
import { VkHoverEdge } from '@vunk-graph/components/hover-edge'
import { VkHoverHighlight } from '@vunk-graph/components/hover-highlight'
import { VkLayoutForceatlas2 } from '@vunk-graph/components/layout-forceatlas2'
import { ref } from 'vue'
import Config from '../graph/config.vue'

const currentHoverEdge = ref('')
const currentHoverNode = ref('')

function rightClick (e: __VkHoverEdge.RightClickEvent) {
  const { original } = e
  original.preventDefault()
}
</script>

<template>
  <div h-400px>
    <VkGraph>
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
  </div>
</template>
