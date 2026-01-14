# Hover Node 悬浮节点

当鼠标悬浮在节点上时，记录当前节点 ID，并可选地显示右键菜单。

## 基础用法

直接在 `VkGraph` 内部使用 `VkHoverNode`。可以使用 `v-model` 绑定当前悬浮的节点 ID。

:::demo
hover-node/basic
:::

## Hover Node Props

:::props
hover-node/src/ctx.ts
:::

## 组件说明

### 交互行为
- **进入节点**：经过 `enterDelay` 触发。
- **离开节点**：经过 `leaveDelay` 触发。如果 `contextMenu` 为 `true` 且菜单正显示，则不会立即清除 `modelValue`。
- **右键点击**：如果当前有悬浮节点，则显示右键菜单。
