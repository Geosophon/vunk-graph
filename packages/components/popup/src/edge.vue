<script lang="ts" setup>
import type { NormalObject } from '@vunk/shared'
import { useGraph, useSigma } from '@vunk-graph/composables'
import { useModelComputed } from '@vunk/core/composables'
import { computed, onBeforeUnmount, ref, shallowRef, watch } from 'vue'
import { GlobalRendererTemplate } from './core'
import { props as dprops, emits } from './ctx'

defineOptions({
  name: 'VkPopupEdge',
  inheritAttrs: false,
})
const props = defineProps(dprops)
const emit = defineEmits(emits)

const model = useModelComputed({
  default: '',
  key: 'modelValue',
}, props, emit)

const sigma = useSigma()
const graph = useGraph()

const coordinates = shallowRef([0, 0])
const currentEdge = ref('')
const attributes = ref<NormalObject>({})
const state = computed(() => ({
  edge: currentEdge.value,
  attributes: attributes.value,
  visible: !!model.value,
  coordinates: coordinates.value,
}))

watch(() => props.modelValue, (edge) => {
  if (edge) {
    const source = graph.source(edge)
    const target = graph.target(edge)
    const sourceAttrs = graph.getNodeAttributes(source) as { x?: number, y?: number }
    const targetAttrs = graph.getNodeAttributes(target) as { x?: number, y?: number }

    if (
      typeof sourceAttrs.x === 'number' && typeof sourceAttrs.y === 'number'
      && typeof targetAttrs.x === 'number' && typeof targetAttrs.y === 'number'
    ) {
      const x = (sourceAttrs.x + targetAttrs.x) / 2
      const y = (sourceAttrs.y + targetAttrs.y) / 2
      currentEdge.value = edge
      attributes.value = graph.getEdgeAttributes(edge)
      coordinates.value = [x, y]
    }
  }
  else {
    currentEdge.value = ''
    attributes.value = {}
  }
}, { immediate: true })

function onClickEdge (e: { edge: string }) {
  model.value = e.edge
}

function onEnterEdge (e: { edge: string }) {
  model.value = e.edge
}

function onLeaveEdge () {
  model.value = ''
}

function onClickStage () {
  model.value = ''
}

watch(() => props.trigger, (val) => {
  sigma.off('clickEdge', onClickEdge)
  sigma.off('enterEdge', onEnterEdge)
  sigma.off('leaveEdge', onLeaveEdge)
  sigma.off('clickStage', onClickStage)

  if (val === 'click') {
    sigma.on('clickEdge', onClickEdge)
    sigma.on('clickStage', onClickStage)
  }
  else if (val === 'hover') {
    sigma.on('enterEdge', onEnterEdge)
    sigma.on('leaveEdge', onLeaveEdge)
    sigma.on('clickStage', onClickStage)
  }
}, { immediate: true })

onBeforeUnmount(() => {
  sigma.off('clickEdge', onClickEdge)
  sigma.off('enterEdge', onEnterEdge)
  sigma.off('leaveEdge', onLeaveEdge)
  sigma.off('clickStage', onClickStage)
})
</script>

<template>
  <GlobalRendererTemplate
    :active="state.visible"
    :data="state"
  >
    <div
      class="vkg-popup"
      v-bind="$attrs"
    >
      <slot
        :edge="state.edge"
        :attributes="state.attributes"
        :coordinates="state.coordinates"
        :visible="state.visible"
      ></slot>
    </div>
  </GlobalRendererTemplate>
</template>
