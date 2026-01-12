<script lang="ts">
import { defineComponent } from 'vue'
import { props } from './ctx'
import { initLayoutForceatlas2 } from './use'

export default defineComponent({
  name: 'VkLayoutForceatlas2',
  props,
  setup (props) {
    initLayoutForceatlas2(props)
    return {}
  },
})
</script>

<template>
  <slot></slot>
</template>
