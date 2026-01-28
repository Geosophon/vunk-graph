<script lang="ts" setup>
import { ContextMenuItem } from '@vunk-graph/components/context-menu'
import { onMounted } from 'vue'

onMounted(() => {
  console.log('Test component mounted')
})
function handleItemClick (action: string) {
  console.log(`点击了: ${action}`)
}
</script>

<template>
  <ContextMenuItem @click="handleItemClick('test')">
    test
  </ContextMenuItem>
</template>
