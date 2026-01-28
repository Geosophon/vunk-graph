<script lang="ts">
import { ContextMenu } from '@vunk-graph/components/context-menu'
import { useSigma } from '@vunk-graph/composables'
import { defineComponent, onBeforeUnmount, onMounted, reactive } from 'vue'
import { emits, props } from './ctx'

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
      },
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
        if (props.beforeLeave) {
          const v = props.beforeLeave()
          if (v === false)
            return
        }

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
    :destroy-on-close="contextMenuDestroyOnClose"
    @update:show="changeContextmenuShow"
  >
    <slot
      :node="contextmenuState.node"
      :coordinates="[
        contextmenuState.options.x,
        contextmenuState.options.y,
      ]"
    ></slot>
  </ContextMenu>
</template>
