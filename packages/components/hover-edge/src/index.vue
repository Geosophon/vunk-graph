<script lang="ts" setup>
import { ContextMenu } from '@vunk-graph/components/context-menu'
import { useEdgeReducer, useGraph, useSigma } from '@vunk-graph/components/graph'
import { onBeforeUnmount, onMounted, reactive, watch } from 'vue'
import { props as dprops, emits } from './ctx'

defineOptions({ name: 'VkHoverEdge' })
const props = defineProps(dprops)
const emit = defineEmits(emits)

const sigma = useSigma()
const graph = useGraph()
const { addMiddleware, removeMiddleware } = useEdgeReducer()

const contextmenuState = reactive({
  edge: '',
  show: false,
  options: {
    x: 0,
    y: 0,
  },
})

function edgeMiddleware (edge: string) {
  const edgeId = props.modelValue
  if (edgeId && graph.hasEdge(edgeId) && edge === edgeId) {
    const res: any = { zIndex: 10, forceLabel: true }
    if (props.activeColor) {
      res.color = props.activeColor
    }
    return res
  }
  return null
}

watch(() => props.modelValue, () => {
  sigma.refresh()
})

onMounted(() => {
  addMiddleware(edgeMiddleware)
})

onBeforeUnmount(() => {
  removeMiddleware(edgeMiddleware)
})

let enterTimer: any = null
let leaveTimer: any = null
function enterHandler ({ edge }: { edge: string }) {
  clearTimeout(leaveTimer)
  enterTimer = setTimeout(() => {
    emit('update:modelValue', edge)
  }, props.enterDelay)
}
function leaveHandler () {
  clearTimeout(enterTimer)
  leaveTimer = setTimeout(() => {
    if (props.contextMenu && contextmenuState.show)
      return

    if (props.beforeLeave) {
      const v = props.beforeLeave()
      if (v === false)
        return
    }

    emit('update:modelValue', '')
  }, props.leaveDelay)
}

onMounted(() => {
  sigma.on('enterEdge', enterHandler)
  sigma.on('leaveEdge', leaveHandler)
})

onBeforeUnmount(() => {
  clearTimeout(enterTimer)
  clearTimeout(leaveTimer)
  sigma.off('enterEdge', enterHandler)
  sigma.off('leaveEdge', leaveHandler)
})

// #region click
onMounted(() => {
  sigma.on('rightClickEdge', rightClickHandler)
  sigma.on('rightClickStage', rightClickHandler)
})
onBeforeUnmount(() => {
  sigma.off('rightClickEdge', rightClickHandler)
  sigma.off('rightClickStage', rightClickHandler)
})
function rightClickHandler ({ event }: any) {
  if (props.modelValue) {
    const { original } = event
    original.preventDefault()
    contextmenuState.show = true
    contextmenuState.edge = props.modelValue
    contextmenuState.options.x = original.x
    contextmenuState.options.y = original.y
    emit('rightClick', {
      edge: props.modelValue,
      original,
    })
  }
}

function changeContextmenuShow (show: boolean) {
  !show && leaveHandler()
}
// #endregion
</script>

<template>
  <ContextMenu
    v-if="contextMenu"
    v-model:show="contextmenuState.show"
    :options="contextmenuState.options"
    :destroy-on-close="contextMenuDestroyOnClose"
    @update:show="changeContextmenuShow"
  >
    <slot
      :edge="contextmenuState.edge"
      :coordinates="[
        contextmenuState.options.x,
        contextmenuState.options.y,
      ]"
    ></slot>
  </ContextMenu>
</template>
