<script lang="ts">
import { useSigma } from '@vunk-graph/composables'
import { defineComponent, onMounted, onUnmounted, watch } from 'vue'
import { emits, props } from './ctx'

export default defineComponent({
  name: 'VkHoverEdge',
  props,
  emits,
  setup (props, { emit }) {
    const sigma = useSigma()
    const graph = sigma.getGraph()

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
        emit('update:modelValue', '')
      }, props.leaveDelay)
    }

    onMounted(() => {
      sigma.on('enterEdge', enterHandler)
      sigma.on('leaveEdge', leaveHandler)
    })

    onUnmounted(() => {
      clearTimeout(enterTimer)
      clearTimeout(leaveTimer)
      sigma.off('enterEdge', enterHandler)
      sigma.off('leaveEdge', leaveHandler)

      if (isApplied) {
        sigma.setSetting('nodeReducer', oldNodeReducer)
        sigma.setSetting('edgeReducer', oldEdgeReducer)
      }
    })

    return {}
  },
})
</script>

<template>
  <slot></slot>
</template>
