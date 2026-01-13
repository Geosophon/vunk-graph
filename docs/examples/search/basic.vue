<script setup lang="ts">
import { VkGraph } from '@vunk-graph/components/graph'
import { VkHoverHighlight } from '@vunk-graph/components/hover-highlight'
import { VkLayoutForceatlas2 } from '@vunk-graph/components/layout-forceatlas2'
import { useGraph } from '@vunk-graph/composables'
import { defineComponent, onMounted, ref } from 'vue'
import Initialized from './initialized.vue'
import SearchController from './SearchController.vue'

const hoveredId = ref('')
</script>

<template>
  <div h-400px border="~ gray-200" relative overflow-hidden>
    <VkGraph>
      <VkLayoutForceatlas2>
        <Initialized />

        <SearchController />

        <VkHoverHighlight
          v-model="hoveredId"
        />
      </VkLayoutForceatlas2>
    </VkGraph>
  </div>
</template>
