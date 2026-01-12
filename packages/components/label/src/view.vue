<script lang="ts" setup>
import { useGraph } from '@vunk-graph/components/graph'
import { ref } from 'vue'
import { SegmentView } from './core'

const props = defineProps({
  filterKey: {
    type: String,
    default: '',
  },
})

const graph = useGraph()
const hiddenValues = ref<string[]>([])

function updateGraph () {
  if (!props.filterKey)
    return
  graph.forEachNode((node, attrs) => {
    const nodeValue = attrs[props.filterKey]
    if (nodeValue !== undefined) {
      graph.setNodeAttribute(node, 'hidden', hiddenValues.value.includes(nodeValue))
    }
  })
}

function toggleItem (value: string) {
  if (!props.filterKey)
    return

  const index = hiddenValues.value.indexOf(value)
  if (index > -1) {
    hiddenValues.value.splice(index, 1)
  }
  else {
    hiddenValues.value.push(value)
  }

  updateGraph()
}
</script>

<template>
  <SegmentView>
    <template #default="{ items, attrs }">
      <ul class="vkg-label-list">
        <li
          v-for="(item, index) in items"
          :key="index"
          v-bind="attrs"
          class="vkg-label-item"
          :class="{ 'is-hidden': hiddenValues.includes(item.attrs.value) }"
          @click="toggleItem(item.attrs.value)"
        >
          <!-- 小圆点 -->
          <span
            class="vkg-label-dot"
            :style="{ backgroundColor: item.attrs.color }"
          ></span>
          <span class="vkg-label-text">{{ item.attrs.label }}</span>
        </li>
      </ul>
    </template>
  </SegmentView>
</template>

<style>
.vkg-label-list {
  list-style: none;
  padding: 0;
  margin: 0;
}
.vkg-label-item{
  display: flex;
  align-items: center;
  cursor: pointer;
  padding: 4px 0;
  transition: opacity 0.2s;
}
.vkg-label-item:hover {
  opacity: 0.8;
}
.vkg-label-item.is-hidden {
  opacity: 0.4;
}
.vkg-label-dot {
  display: inline-block;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  margin-right: 0.8em;
  flex-shrink: 0;
}
.vkg-label-text {
  font-size: 14px;
  user-select: none;
}
</style>
