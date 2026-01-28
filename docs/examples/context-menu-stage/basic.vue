<script lang="ts" setup>
import { ContextMenuItem } from '@vunk-graph/components/context-menu'
import { VkContextMenuStage } from '@vunk-graph/components/context-menu-stage'
import { VkGraph } from '@vunk-graph/components/graph'
import { VkLayoutForceatlas2 } from '@vunk-graph/components/layout-forceatlas2'
import { ElMessage } from 'element-plus'
import Config from '../graph/config.vue'
import Test from './test.vue'

function handleItemClick (action: string) {
  ElMessage.success(`点击了: ${action}`)
}
</script>

<template>
  <div h-400px>
    <VkGraph>
      <VkLayoutForceatlas2>
        <Config />

        <VkContextMenuStage>
          <ContextMenuItem @click="handleItemClick('新建节点')">
            新建节点
          </ContextMenuItem>
          <ContextMenuItem @click="handleItemClick('清除选中')">
            清除选中
          </ContextMenuItem>
          <ContextMenuItem @click="handleItemClick('重置视图')">
            重置视图
          </ContextMenuItem>
          <Test></Test>
        </VkContextMenuStage>
      </VkLayoutForceatlas2>
    </VkGraph>
  </div>
</template>
