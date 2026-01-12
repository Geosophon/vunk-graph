# Graph View UI 视图图层

用于在图表画布之上叠加 Vue 组件（HTML 元素），并使其位置与图表内部的坐标系统同步。

## 基础用法

通过 `coordinates` 属性指定图表的内部坐标 $[x, y]$，组件会自动将其转换为屏幕像素位置。当图表被拖动、缩放或执行布局动画时，UI 元素会自动跟随。

:::demo
graph-view-ui/basic
:::

## Graph View UI Props

:::props
graph-view-ui/src/ctx.ts
:::

## 组件说明

### 实现原理
该组件通过监听 Sigma 实例的 `afterRender` 事件，实时调用 `sigma.graphToViewport` 方法将图坐标转换为 DOM 容器内的相对像素坐标，并利用 `transform: translate(-50%, -50%)` 实现居中定位。

### 注意事项
- 必须放置在 `VkGraph` 组件内部。
- 可以设置 `pointer-events: none` 以避免干扰图表的交互
