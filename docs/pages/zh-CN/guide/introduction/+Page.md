# Introduction 介绍

`@vunk/graph` 是一个基于 Vue 3、Graphology 和 Sigma.js 构建的高性能关系图谱组件库。

## 特性

- **高性能渲染**：基于 Sigma.js (WebGL) 实现，能够轻松处理数万甚至数十万级别的节点与边。
- **力导向布局**：内置 ForceAtlas2 布局算法，支持实时更新与动态交互。
- **声明式组件**：采用 Vue 组件化思想，通过标签定义图、标签及布局插件，上手简单。
- **灵活的数据操作**：底层使用 Graphology 标准，方便进行复杂的图论分析。
- **开箱即用**：提供悬浮高亮、图例过滤、自动布局等常用功能组件。

## 架构

整个库采用 Monorepo 结构，主要包含以下几个部分：

- **@vunk/graph/components**：Vue 组件层，如 `<VkGraph>`、`<VkLayoutForceatlas2>`。
- **@vunk/graph/composables**：提供逻辑复用的 Composition API，如 `useGraph`、`useSigma`。
- **@vunk/graph/shared**：通用的工具函数和常量。
- **@vunk/graph/api**：可选的后端数据对接层。

## 快速入门

### 安装

```bash
pnpm add @vunk/graph graphology sigma
```

### 基础用法

```vue
<script lang="ts" setup>
import { VkGraph } from '@vunk/graph/components/graph'
import { useGraph } from '@vunk/graph/composables'
import { onMounted } from 'vue'

function MyGraphData () {
  const graph = useGraph()
  onMounted(() => {
    graph.addNode('n1', { label: 'Node 1', x: 0, y: 0, size: 10, color: 'blue' })
    graph.addNode('n2', { label: 'Node 2', x: 1, y: 1, size: 10, color: 'red' })
    graph.addEdge('n1', 'n2', { size: 2, color: '#ccc' })
  })
  return null
}
</script>

<template>
  <div style="height: 400px">
    <VkGraph>
      <MyGraphData />
    </VkGraph>
  </div>
</template>
```
