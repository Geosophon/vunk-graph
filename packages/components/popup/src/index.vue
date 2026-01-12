<script lang="ts" setup>
import { useSigma } from '@vunk-graph/composables'
import { computed, onBeforeUnmount, onMounted, shallowRef } from 'vue'
import { GlobalRendererTemplate } from './core'
import { props as dprops, emits } from './ctx'

const props = defineProps(dprops)
const emit = defineEmits(emits)

const sigma = useSigma()

const coordinates = shallowRef([0, 0])
const state = computed(() => ({
  visible: props.modelValue,
  coordinates: coordinates.value,
}))

function onClickNode (e: { node: string }) {
  const { node } = e
  const nodeDisplayData = sigma.getNodeDisplayData(node)
  if (nodeDisplayData) {
    coordinates.value = [nodeDisplayData.x, nodeDisplayData.y]
    emit('update:modelValue', true)
  }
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
    <div class="vkg-popup">
      <slot></slot>
    </div>
  </GlobalRendererTemplate>
</template>
