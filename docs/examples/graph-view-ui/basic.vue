<script lang="ts" setup>
import { VkGraph } from '@vunk-graph/components/graph'
import { VkGraphViewUi } from '@vunk-graph/components/graph-view-ui'
import { useGraph } from '@vunk-graph/composables'
import { defineComponent, onMounted, ref } from 'vue'

const dotCoords = ref([10, 10])

const Initialized = defineComponent({
  setup () {
    const graph = useGraph()

    onMounted(() => {
      graph.addNode('center', { label: 'Center', x: 0, y: 0, size: 20, color: '#ee6666' })
      graph.addNode('n1', { label: 'Node 1', x: 10, y: 10, size: 10, color: '#5470c6' })
      graph.addNode('n2', { label: 'Node 2', x: -10, y: 0, size: 10, color: '#91cc75' })
      graph.addEdge('center', 'n1', { size: 2, color: '#ccc' })
      graph.addEdge('center', 'n2', { size: 2, color: '#ccc' })
    })

    return () => null
  },
})

function moveUI () {
  dotCoords.value = [Math.random() * 20 - 10, Math.random() * 20 - 10]
}
</script>

<template>
  <div h-400px border="~ gray-200" relative overflow-hidden>
    <div absolute top-2 left-2 z-10>
      <button class="px-2 py-1 bg-white border border-gray-300 rounded shadow-sm text-sm" @click="moveUI">
        随机移动 UI 位置
      </button>
    </div>

    <VkGraph>
      <Initialized />

      <!-- 始终跟随图坐标 [0,0] 的 UI -->
      <VkGraphViewUi
        :coordinates="[0, 10]"
        class="page-graph-view-ui-fixed-center"
      >
        <div class="px-2 py-1 bg-red-500 text-white text-xs rounded shadow-lg whitespace-nowrap">
          (0,10)
        </div>
      </VkGraphViewUi>

      <!-- 动态位置的 UI -->
      <VkGraphViewUi :coordinates="dotCoords">
        <div class="w-4 h-4 rounded-full bg-blue-500 border-2 border-white shadow-md animate-pulse"></div>
      </VkGraphViewUi>

      <!-- 气泡框 -->
      <VkGraphViewUi :coordinates="[-10, 0]">
        <div class="vk-bubble">
          <div class="vk-bubble__inner">
            气泡框：(-10, 0)
          </div>
          <div class="vk-bubble__tip"></div>
        </div>
      </VkGraphViewUi>
    </VkGraph>
  </div>
</template>

<style scoped>
.vk-bubble {
  display: flex;
  flex-direction: column;
  align-items: center;
  /* VkGraphViewUi 默认居中 (translate -50%, -50%) */
  /* 向上再平移 50% 使其底部对齐坐标点，再加 10px 避开节点 */
  transform: translateY(calc(-50% - 10px));
}
.vk-bubble__inner {
  background-color: #fff;
  border: 1px solid #e4e7ed;
  border-radius: 4px;
  padding: 6px 10px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  font-size: 13px;
  color: #303133;
  white-space: nowrap;
  position: relative;
  z-index: 2;
}
.vk-bubble__tip {
  width: 8px;
  height: 8px;
  background-color: #fff;
  border-right: 1px solid #e4e7ed;
  border-bottom: 1px solid #e4e7ed;
  transform: rotate(45deg);
  margin-top: -4.5px;
  position: relative;
  z-index: 1;
  box-shadow: 2px 2px 3px -1px rgba(0, 0, 0, 0.05);
}
</style>
