<script lang="ts">
import { defineComponent } from 'vue'
// import { emits, props } from './ctx'
import { initLayoutForceatlas2 } from './use'

export default defineComponent({
  name: 'VkLayoutForceatlas2',
  setup () {
    initLayoutForceatlas2()
    return {}
  },
})
</script>

<template>
  <slot></slot>
</template>
