# Hover Edge 悬浮边高亮

当鼠标悬浮在边（关系）上时，高亮该边及其直接连接的两个节点，其余部分淡出。

## 基础用法

直接在 `VkGraph` 内部使用 `VkHoverEdge`。可以使用 `v-model` 绑定当前高亮的边 ID。

:::demo
hover-edge/basic
:::

## Hover Edge Props

:::props
hover-edge/src/ctx.ts
:::

## 组件说明

### 交互行为
- **进入边**：经过 `delay` 触发（默认 200ms）。该边及其两端节点保持原色，图中其他元素变为 `nodeFadeColor` 或 `edgeFadeColor`。
- **离开边**：恢复图表原始状态。
