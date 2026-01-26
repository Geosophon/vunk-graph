# Context Menu Stage 空区域右键菜单

在图表的空白区域（Stage）点击右键时显示自定义菜单。

## 基础用法

直接在 `VkGraph` 内部使用 `VkContextMenuStage`。

:::demo
context-menu-stage/basic
:::

## Context Menu Stage Props

:::props
context-menu-stage/src/ctx.ts
:::

## 组件说明

### 交互行为
- **右键点击空白区域**：触发 `rightClickStage` 事件，显示菜单。
- **自动定位**：菜单会自动定位到鼠标点击的位置。
- **v-model**：支持 `v-model` 绑定显示状态。
