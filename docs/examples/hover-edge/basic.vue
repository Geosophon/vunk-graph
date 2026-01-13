<script lang="ts" setup>
import { VkGraph } from '@vunk-graph/components/graph'
import { VkHoverEdge } from '@vunk-graph/components/hover-edge'
import { VkLayoutForceatlas2 } from '@vunk-graph/components/layout-forceatlas2'
import { ref } from 'vue'
import Config from '../graph/config.vue'

const currentHoverEdge = ref('')
</script>

<template>
  <div h-400px>
    <VkGraph>
      <VkLayoutForceatlas2>
        <Config></Config>
        <VkHoverEdge
          v-model="currentHoverEdge"
        ></VkHoverEdge>
      </VkLayoutForceatlas2>
    </VkGraph>
    <div mt-2>
      Hovered Edge ID: {{ currentHoverEdge || 'None' }}
    </div>
  </div>
</template>
