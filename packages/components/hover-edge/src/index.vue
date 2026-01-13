<script lang="ts">
import type { MenuOptions } from '@imengyu/vue3-context-menu'
import { ContextMenu } from '@imengyu/vue3-context-menu'
import { useSigma } from '@vunk-graph/composables'
import { defineComponent, onBeforeUnmount, onMounted, reactive, watch } from 'vue'
import { emits, props } from './ctx'
import '@imengyu/vue3-context-menu/lib/vue3-context-menu.css'

export default defineComponent({
  name: 'VkHoverEdge',
  components: {
    ContextMenu,
  },
  props,
  emits,
  setup (props, { emit }) {
    const sigma = useSigma()
    const graph = sigma.getGraph()

    const contextmenuState = reactive({
      edge: '',
      show: false,
      options: {
        x: 0,
        y: 0,
      } as MenuOptions,
    })

    let oldNodeReducer: any = null
    let oldEdgeReducer: any = null
    let isApplied = false

    watch(() => props.modelValue, (edgeId) => {
      if (edgeId && graph.hasEdge(edgeId)) {
        if (!isApplied) {
          oldNodeReducer = sigma.getSetting('nodeReducer')
          oldEdgeReducer = sigma.getSetting('edgeReducer')
          isApplied = true
        }

        sigma.setSetting('edgeReducer', (edge, data) => {
          const baseData = oldEdgeReducer ? oldEdgeReducer(edge, data) : data
          if (edge === edgeId) {
            const res = { ...baseData, zIndex: 10, forceLabel: true }
            if (props.activeColor) {
              res.color = props.activeColor
            }
            return res
          }
          return baseData
        })
      }
      else {
        if (isApplied) {
          sigma.setSetting('nodeReducer', oldNodeReducer)
          sigma.setSetting('edgeReducer', oldEdgeReducer)
          isApplied = false
        }
      }
    })

    let enterTimer: any = null
    let leaveTimer: any = null
    const enterHandler = ({ edge }: { edge: string }) => {
      clearTimeout(leaveTimer)
      enterTimer = setTimeout(() => {
        emit('update:modelValue', edge)
      }, props.enterDelay)
    }
    const leaveHandler = () => {
      clearTimeout(enterTimer)
      leaveTimer = setTimeout(() => {
        if (props.contextMenu && contextmenuState.show)
          return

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

      if (isApplied) {
        sigma.setSetting('nodeReducer', oldNodeReducer)
        sigma.setSetting('edgeReducer', oldEdgeReducer)
      }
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

    return {
      changeContextmenuShow,
      contextmenuState,
    }
  },
})
</script>

<template>
  <ContextMenu
    v-if="contextMenu"
    v-model:show="contextmenuState.show"
    :options="contextmenuState.options"
    @update:show="changeContextmenuShow"
  >
    <slot :edge="contextmenuState.edge"></slot>
  </ContextMenu>
</template>
