# Graph

图表容器组件，用于初始化图引擎（Graphology）和渲染引擎（Sigma.js）。

## 基础用法

最简单的用法，通过子组件调用 `useGraph` 来操作图数据。

:::demo
graph/simple
:::

## 进阶示例

结合布局插件和悬浮高亮插件的完整示例。

:::demo
graph/basic
>>>subs
[graph/config, graph/api]
>>>
:::

## Graph Props

:::props
graph/src/ctx.ts
:::

## Composables

### useGraph

获取当前图表的 `graphology` 实例，用于操作节点和边。

```typescript
import { useGraph } from '@vunk-graph/composables'

const graph = useGraph()

graph.addNode('node-1', { label: 'Node 1', x: 0, y: 0, size: 10 })
```

### useSigma

获取当前图表的 `sigma` 实例，用于监听事件或控制视口。

```typescript
import { useSigma } from '@vunk-graph/components/graph'

const sigma = useSigma()

sigma.on('clickNode', ({ node }) => {
  console.log(node)
})
```
