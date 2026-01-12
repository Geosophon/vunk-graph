<script lang="ts" setup>
import type { __VkGraph } from '@vunk-graph/components/graph'
import { VkGraph } from '@vunk-graph/components/graph'
import { VkHoverHighlight } from '@vunk-graph/components/hover-highlight'
import { VkLayoutForceatlas2 } from '@vunk-graph/components/layout-forceatlas2'
import { ref } from 'vue'
import Config from './config.vue'

const currentHoverNode = ref('')
const defaultOptions: __VkGraph.DefaultOptions = {
  edgeLabelSize: 10,
  edgeLabelColor: {
    color: '#555',
  },
}
</script>

<template>
  <div h-400px>
    <VkGraph :default-options="defaultOptions">
      <VkLayoutForceatlas2>
        <Config></Config>

        <VkHoverHighlight
          v-model="currentHoverNode"
        ></VkHoverHighlight>
      </VkLayoutForceatlas2>
    </VkGraph>
  </div>
</template>
