<script lang="ts">
import { VkGraphViewUi } from '@vunk-graph/components/graph-view-ui'
import { defineComponent } from 'vue'
import { GlobalRenderer } from './core'
import { emits, props } from './ctx'

export default defineComponent({
  name: 'VkPopupProvider',
  components: {
    VkGraphViewUi,
    GlobalRenderer,
  },
  props,
  emits,
})
</script>

<template>
  <GlobalRenderer>
    <template #preset="{ renderer, data }">
      <VkGraphViewUi
        v-show="data?.visible"
        :coordinates="data?.coordinates"
      >
        <div class="vkg-popup-global">
          <div class="vkg-popup-global__inner">
            <component :is="renderer" />
          </div>
          <div class="vkg-popup-global__tip"></div>
        </div>
      </VkGraphViewUi>
    </template>

    <slot></slot>
  </GlobalRenderer>
</template>

<style>
.vkg-popup-global {
  display: flex;
  flex-direction: column;
  align-items: center;
  /* VkGraphViewUi 默认居中 (translate -50%, -50%) */
  /* 向上再平移 50% 使其底部对齐坐标点，再加 10px 避开节点 */
  transform: translateY(calc(-50% - 10px));
}
.vkg-popup-global__inner {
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
.vkg-popup-global__tip {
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
