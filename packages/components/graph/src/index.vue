<script lang="ts">
import type { Ref } from 'vue'
import { VkLabelProvider } from '@vunk-graph/components/label'
import { VkPopupProvider } from '@vunk-graph/components/popup'
import Sigma from 'sigma'
import { defineComponent, onBeforeUnmount, onMounted, ref } from 'vue'
import { emits, props } from './ctx'
import { initGraph } from './useGraph'
import { provideSigma } from './useSigma'

export default defineComponent({
  name: 'VkGraph',
  components: {
    VkLabelProvider,
    VkPopupProvider,
  },
  props,
  emits,
  setup (props, { emit }) {
    const elRef = ref() as Ref<HTMLDivElement>
    const graph = initGraph()
    const ready = ref(false)

    onMounted(() => {
      const sigma = new Sigma(graph, elRef.value, {
        renderEdgeLabels: true,
        enableEdgeEvents: true,
        ...props.defaultOptions,
      })
      provideSigma(sigma)

      ready.value = true

      onBeforeUnmount(() => {
        sigma.kill()
      })
    })

    return {
      elRef,
      ready,
      graph,
    }
  },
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
