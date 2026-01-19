<script lang="ts" setup>
import { useGraph, useSigma } from '@vunk-graph/composables'
import { computed, onBeforeUnmount, onMounted, ref, shallowRef } from 'vue'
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

const coordinates = shallowRef([0, 0])
const currentNode = ref('')
const attributes = ref({})
const state = computed(() => ({
  node: currentNode.value,
  attributes: attributes.value,
  visible: props.modelValue,
  coordinates: coordinates.value,
}))

function onClickNode (e: { node: string }) {
  const { node } = e
  const attrs = graph.getNodeAttributes(node) as { x?: number, y?: number }

  if (typeof attrs.x !== 'number' || typeof attrs.y !== 'number')
    return
  currentNode.value = node
  attributes.value = attrs
  coordinates.value = [attrs.x, attrs.y]
  emit('update:modelValue', true)
}

function onClickStage () {
  emit('update:modelValue', false)
}

onMounted(() => {
  sigma.on('clickNode', onClickNode)
  sigma.on('clickStage', onClickStage)
})

onBeforeUnmount(() => {
  sigma.off('clickNode', onClickNode)
  sigma.off('clickStage', onClickStage)
})
</script>

<template>
  <GlobalRendererTemplate
    :active="modelValue"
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
