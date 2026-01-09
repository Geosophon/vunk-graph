<script lang="ts" setup>
import { VkGraph } from '@vunk-graph/components/graph'
import { VkLayoutForceatlas2 } from '@vunk-graph/components/layout-forceatlas2'
import Config from './config.vue'
</script>

<template>
  <div h-400px>
    <VkGraph>
      <VkLayoutForceatlas2>
        <Config></Config>
      </VkLayoutForceatlas2>
    </VkGraph>
  </div>
</template>
