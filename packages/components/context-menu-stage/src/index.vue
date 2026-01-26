<script lang="ts">
import { ContextMenu } from '@vunk-graph/components/context-menu'
import { useSigma } from '@vunk-graph/composables'
import { useModelComputed } from '@vunk/core/composables'
import { defineComponent, onBeforeUnmount, onMounted, reactive } from 'vue'
import { emits, props } from './ctx'

export default defineComponent({
  name: 'VkContextMenuStage',
  components: {
    ContextMenu,
  },
  props,
  emits,
  setup (props, { emit }) {
    const sigma = useSigma()

    const show = useModelComputed({
      default: false,
      key: 'modelValue',
    }, props, emit)

    const contextmenuState = reactive({
      options: {
        x: 0,
        y: 0,
      },
    })

    function rightClickHandler ({ event }: any) {
      const { original } = event
      original.preventDefault()

      contextmenuState.options.x = original.x
      contextmenuState.options.y = original.y
      show.value = true

      emit('rightClick', {
        original,
      })
    }

    onMounted(() => {
      sigma.on('rightClickStage', rightClickHandler)
    })

    onBeforeUnmount(() => {
      sigma.off('rightClickStage', rightClickHandler)
    })

    return {
      show,
      contextmenuState,
    }
  },
})
</script>

<template>
  <ContextMenu
    v-model:show="show"
    :options="contextmenuState.options"
  >
    <slot
      :visible="show"
      :coordinates="[
        contextmenuState.options.x,
        contextmenuState.options.y,
      ]"
    ></slot>
  </ContextMenu>
</template>
