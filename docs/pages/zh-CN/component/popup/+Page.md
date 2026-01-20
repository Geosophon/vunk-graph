---
title: Popup 弹窗
lang: zh-CN
---

# Popup 弹窗

用于在图表节点或边上显示浮层信息。

## 节点弹窗

点击节点时显示弹窗。

:::demo
popup/basic
:::

## 边弹窗

点击边时在边的中心点显示弹窗。

:::demo
popup/edge
:::

## API

### VkPopup (节点弹窗)

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| v-model | 是否显示弹窗 | `boolean` | `false` |

#### 插槽 (Slots)

| 名称 | 说明 | 参数 |
| --- | --- | --- |
| default | 弹窗内容 | `{ node: string, attributes: any, coordinates: [number, number], visible: boolean }` |

### VkPopupEdge (边弹窗)

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| v-model | 是否显示弹窗 | `boolean` | `false` |

#### 插槽 (Slots)

| 名称 | 说明 | 参数 |
| --- | --- | --- |
| default | 弹窗内容 | `{ edge: string, attributes: any, coordinates: [number, number], visible: boolean }` |
