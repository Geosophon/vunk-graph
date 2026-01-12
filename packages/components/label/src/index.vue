<script lang="ts">
import { defineComponent } from 'vue'
import { Segment } from './core'
import { emits, props } from './ctx'

export default defineComponent({
  name: 'VkLabel',
  components: {
    Segment,
  },
  props,
  emits,
})
</script>

<template>
  <Segment
    :value="value"
    :label="label"
    :color="color"
  ></Segment>
</template>
