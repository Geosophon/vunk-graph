# Hover Highlight 悬浮高亮

当鼠标悬浮在节点上时，高亮该节点及其关联的边，其余部分淡出。

## 基础用法

直接在 `VkGraph` 内部使用 `VkHoverHighlight`。可以使用 `v-model` 绑定当前高亮的节点 ID。

:::demo
hover-highlight/basic
:::

## Hover Highlight Props

:::props
hover-highlight/src/ctx.ts
:::

## 组件说明

### 交互行为
- **进入节点**：经过 `delay` 触发。该节点及其一阶邻边及邻居保持原色，图中其他元素变为 `nodeFadeColor` 或 `edgeFadeColor`。
- **离开节点**：恢复图表原始状态。
