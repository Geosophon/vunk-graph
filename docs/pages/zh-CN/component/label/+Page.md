---
title: Label
lang: zh-CN
---

# Label 标签/图例

用于在图表中定义分类标签，并提供自动过滤功能。

## 基础用法

通过 `VkLabel` 定义分类，`VkLabelView` 展示图例。点击图例项可以自动过滤（隐藏/显示）图中对应 `filter-key` 的节点。

:::demo
label/simple
:::

## 进阶示例

结合真实数据和自动布局的使用场景。

:::demo
label/basic
:::

## Label Props

`VkLabel` 用于注册一个标签项。

:::props
label/src/ctx.ts
:::

## LabelView Props

`VkLabelView` 用于展示已注册的标签，并提供交互。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| filter-key | 过滤时对应的节点属性字段名 | string | - |

## 组件说明

### VkLabelProvider
该组件已内置在 `VkGraph` 中，通常不需要手动调用。它负责管理所有的 `VkLabel` 实例。

### VkLabel
用于在 provider 中注册一个具体的标签项（颜色、标签名、对应值）。

### VkLabelView
图例组件，必须放在 `VkGraph` 内部。它会监听点击事件并根据 `filter-key` 自动调用 `graph.setNodeAttribute(node, 'hidden', ...)`。
