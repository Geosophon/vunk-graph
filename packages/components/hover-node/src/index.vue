<script lang="ts">
import type { MenuOptions } from '@imengyu/vue3-context-menu'
import { ContextMenu } from '@imengyu/vue3-context-menu'
import { useSigma } from '@vunk-graph/composables'
import { defineComponent, onBeforeUnmount, onMounted, reactive } from 'vue'
import { emits, props } from './ctx'
import '@imengyu/vue3-context-menu/lib/vue3-context-menu.css'

export default defineComponent({
  name: 'VkHoverNode',
  components: {
    ContextMenu,
  },
  props,
  emits,
  setup (props, { emit }) {
    const sigma = useSigma()

    const contextmenuState = reactive({
      node: '',
      show: false,
      options: {
        x: 0,
        y: 0,
      } as MenuOptions,
    })

    let enterTimer: any = null
    let leaveTimer: any = null
    const enterHandler = ({ node }: { node: string }) => {
      clearTimeout(leaveTimer)
      enterTimer = setTimeout(() => {
        emit('update:modelValue', node)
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
      sigma.on('enterNode', enterHandler)
      sigma.on('leaveNode', leaveHandler)
    })

    onBeforeUnmount(() => {
      clearTimeout(enterTimer)
      clearTimeout(leaveTimer)
      sigma.off('enterNode', enterHandler)
      sigma.off('leaveNode', leaveHandler)
    })

    // #region click
    onMounted(() => {
      sigma.on('rightClickNode', rightClickHandler)
      sigma.on('rightClickStage', rightClickHandler)
    })
    onBeforeUnmount(() => {
      sigma.off('rightClickNode', rightClickHandler)
      sigma.off('rightClickStage', rightClickHandler)
    })
    function rightClickHandler ({ event }: any) {
      if (props.modelValue) {
        const { original } = event
        original.preventDefault()
        contextmenuState.show = true
        contextmenuState.node = props.modelValue
        contextmenuState.options.x = original.x
        contextmenuState.options.y = original.y
        emit('rightClick', {
          node: props.modelValue,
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
    <slot :node="contextmenuState.node"></slot>
  </ContextMenu>
</template>
