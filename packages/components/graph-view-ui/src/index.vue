<script lang="ts">
import type { NormalObject } from '@vunk/shared'
import { useSigma } from '@vunk-graph/components/graph'
import { defineComponent, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { emits, props } from './ctx'

export default defineComponent({
  name: 'VkGraphViewUi',
  props,
  emits,
  setup (props) {
    const sigma = useSigma()
    const style = ref<NormalObject>({
      'position': 'absolute' as const,
      'left': '0',
      'top': '0',
      'display': 'none',

      '--vkg-graph-ratio': '1',
      '--vkg-graph-spacing': '1px',
    })

    const updatePosition = () => {
      if (!props.coordinates || props.coordinates.length < 2) {
        style.value.display = 'none'
        return
      }

      const [x, y] = props.coordinates
      const pos = sigma.graphToViewport({ x, y })
      const ratio = sigma.getCamera().ratio

      style.value['--vkg-graph-ratio'] = ratio.toString()
      style.value['--vkg-graph-spacing'] = `${1 / ratio}px`

      style.value.left = `${pos.x}px`
      style.value.top = `${pos.y}px`
      style.value.display = 'block'
    }

    onMounted(() => {
      sigma.on('afterRender', updatePosition)
      watch(() => props.coordinates, updatePosition, { deep: true, immediate: true })
    })

    onBeforeUnmount(() => {
      sigma.off('afterRender', updatePosition)
    })

    return {
      style,
    }
  },
})
</script>

<template>
  <div
    class="vkg-graph-view-ui"
    :style="style"
  >
    <slot></slot>
  </div>
</template>

<style>
.vkg-graph-view-ui {
  z-index: 1;
  transform: translate(-50%, -50%);
  pointer-events: none;
}
.vkg-graph-view-ui > * {
  pointer-events: auto;
}
</style>
