<script lang="ts" setup>
import { useGraph, useSigma } from '@vunk-graph/composables'
import { useModelComputed } from '@vunk/core/composables'
import { computed, onBeforeUnmount, ref, shallowRef, watch } from 'vue'
import { GlobalRendererTemplate } from './core'
import { props as dprops, emits } from './ctx'

defineOptions({
  name: 'VkPopup',
  inheritAttrs: false,
})
const props = defineProps(dprops)
const emit = defineEmits(emits)

const sigma = useSigma()
const graph = useGraph()

const model = useModelComputed({
  default: '',
  key: 'modelValue',
}, props, emit)

const coordinates = shallowRef([0, 0])
const currentNode = ref('')
const attributes = ref({})
const state = computed(() => ({
  node: currentNode.value,
  attributes: attributes.value,
  visible: !!model.value,
  coordinates: coordinates.value,
}))

watch(model, (node) => {
  if (node) {
    const attrs = graph.getNodeAttributes(node) as { x?: number, y?: number }
    if (typeof attrs.x === 'number' && typeof attrs.y === 'number') {
      currentNode.value = node
      attributes.value = attrs
      coordinates.value = [attrs.x, attrs.y]
    }
  }
  else {
    currentNode.value = ''
    attributes.value = {}
  }
}, { immediate: true })

function onClickNode (e: { node: string }) {
  model.value = e.node
}

function onEnterNode (e: { node: string }) {
  model.value = e.node
}

function onLeaveNode () {
  model.value = ''
}

function onClickStage () {
  model.value = ''
}

watch(() => props.trigger, (val) => {
  sigma.off('clickNode', onClickNode)
  sigma.off('enterNode', onEnterNode)
  sigma.off('leaveNode', onLeaveNode)
  sigma.off('clickStage', onClickStage)

  if (val === 'click') {
    sigma.on('clickNode', onClickNode)
    sigma.on('clickStage', onClickStage)
  }
  else if (val === 'hover') {
    sigma.on('enterNode', onEnterNode)
    sigma.on('leaveNode', onLeaveNode)
    sigma.on('clickStage', onClickStage)
  }
}, { immediate: true })

onBeforeUnmount(() => {
  sigma.off('clickNode', onClickNode)
  sigma.off('enterNode', onEnterNode)
  sigma.off('leaveNode', onLeaveNode)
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
        :node="state.node"
        :attributes="state.attributes"
        :coordinates="state.coordinates"
        :visible="state.visible"
      ></slot>
    </div>
  </GlobalRendererTemplate>
</template>
