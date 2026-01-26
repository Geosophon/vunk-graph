<script lang="ts" setup>
import type { Ref } from 'vue'
import { VkLabelProvider } from '@vunk-graph/components/label'
import { VkPopupProvider } from '@vunk-graph/components/popup'
import Sigma from 'sigma'
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { props as dprops, emits } from './ctx'
import { initEdgeReducer } from './useEdgeReducer'
import { initGraph } from './useGraph'
import { initNodeReducer } from './useNodeReducer'
import { provideSigma } from './useSigma'

defineOptions({
  name: 'VkGraph',
})
const props = defineProps(dprops)
const emit = defineEmits(emits)

const { nodeReducer } = initNodeReducer()
const { edgeReducer } = initEdgeReducer()

const elRef = ref() as Ref<HTMLDivElement>
const graph = initGraph()
const ready = ref(false)

onMounted(() => {
  const sigma = new Sigma(graph, elRef.value, {
    renderEdgeLabels: true,
    enableEdgeEvents: true,
    nodeReducer,
    edgeReducer,
    ...props.defaultOptions,
  })
  provideSigma(sigma)

  ready.value = true

  emit('load', { sigma, graph })

  onBeforeUnmount(() => {
    sigma.kill()
  })
})
</script>

<template>
  <div class="vkg-grap-x">
    <div
      ref="elRef"
      class="vkg-grap"
    ></div>
    <VkLabelProvider>
      <VkPopupProvider v-if="ready">
        <slot></slot>
      </VkPopupProvider>
    </VkLabelProvider>
  </div>
</template>

<style>
.vkg-grap, .vkg-grap-x {
  width: 100%;
  height: 100%;
  position: relative;
}
</style>
