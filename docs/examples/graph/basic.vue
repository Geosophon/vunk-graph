<script lang="ts" setup>
import type { __VkGraph } from '@vunk-graph/components/graph'
import { VkGraph } from '@vunk-graph/components/graph'
import { VkLayoutForceatlas2 } from '@vunk-graph/components/layout-forceatlas2'
import Config from './config.vue'

const defaultOptions: __VkGraph.DefaultOptions = {
  edgeLabelSize: 12,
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
      </VkLayoutForceatlas2>
    </VkGraph>
  </div>
</template>
