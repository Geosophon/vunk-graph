<script lang="ts">
import { useGraph, useSigma } from '@vunk-graph/composables'
import { defineComponent, onBeforeUnmount, onMounted, reactive } from 'vue'
import { emits, props } from './ctx'

export default defineComponent({
  name: 'VkLinkGuide',
  props,
  emits,
  setup (props, { emit }) {
    const sigma = useSigma()
    const graph = useGraph()

    const mousePos = reactive({ x: 0, y: 0 })
    const sourcePos = reactive({ x: 0, y: 0 })

    function updateSourcePos () {
      if (!props.from)
        return

      // Graph View UI style: start from graph coordinates, then project to viewport.
      if (!graph.hasNode(props.from))
        return

      const attrs = graph.getNodeAttributes(props.from) as { x?: number, y?: number }
      if (typeof attrs.x !== 'number' || typeof attrs.y !== 'number')
        return

      const pos = sigma.graphToViewport({ x: attrs.x, y: attrs.y })
      sourcePos.x = pos.x
      sourcePos.y = pos.y
    }

    function onSigmaMouseMove (e: any) {
      mousePos.x = e.event.x
      mousePos.y = e.event.y
    }

    function onClickNode ({ node }: { node: string }) {
      if (node !== props.from) {
        emit('link', node)
      }
    }

    function onClickStage () {
      emit('cancel')
    }

    onMounted(() => {
      sigma.on('moveBody', onSigmaMouseMove)
      sigma.on('clickNode', onClickNode)
      sigma.on('clickStage', onClickStage)
      sigma.on('afterRender', updateSourcePos)
      updateSourcePos()

      // Initialize line endpoint at source until first mousemove.
      mousePos.x = sourcePos.x
      mousePos.y = sourcePos.y
    })

    onBeforeUnmount(() => {
      sigma.off('moveBody', onSigmaMouseMove)
      sigma.off('clickNode', onClickNode)
      sigma.off('clickStage', onClickStage)
      sigma.off('afterRender', updateSourcePos)
    })

    return {
      mousePos,
      sourcePos,
    }
  },
})
</script>

<template>
  <svg class="vkg-link-guide">
    <defs>
      <marker
        id="arrowhead-guide"
        markerWidth="10"
        markerHeight="7"
        refX="9"
        refY="3.5"
        orient="auto"
      >
        <polygon
          points="0 0, 10 3.5, 0 7"
          fill="#409eff"
        />
      </marker>
    </defs>
    <line
      :x1="sourcePos.x"
      :y1="sourcePos.y"
      :x2="mousePos.x"
      :y2="mousePos.y"
      stroke="#409eff"
      stroke-width="2"
      stroke-dasharray="5,5"
      marker-end="url(#arrowhead-guide)"
    />
  </svg>
</template>

<style>
.vkg-link-guide {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 9999;
}
</style>
