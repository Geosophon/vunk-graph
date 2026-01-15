# Link Guide 连线引导

该组件用于在图表上显示一个从起始节点到鼠标当前位置的引导线，常用于交互式创建边。

## 基础用法

点击按钮设置起始节点 ID，即可开启连线引导。

:::demo
link-guide/basic
:::

## LinkGuide Props

:::props
link-guide/src/ctx.ts
:::

## LinkGuide Events

| 事件名 | 说明 | 回调参数 |
| --- | --- | --- |
| link | 点击非起始节点时触发 | (to: string) 目标节点 ID |
| cancel | 点击空白处时触发 | - |
