# Layout ForceAtlas2

ForceAtlas2 是一种通过力导向算法实现图布局的组件。

## 基础用法

:::demo
layout-forceatlas2/basic
:::

## 配置布局

可以通过 `settings` 属性配置布局参数。

:::demo
layout-forceatlas2/settings
:::

## Layout Forceatlas2 Props

:::props
layout-forceatlas2/src/ctx.ts
:::

## useLayoutForceatlas2

可以通过 `useLayoutForceatlas2` 获取布局实例。

```typescript
import { useLayoutForceatlas2 } from '@vunk-graph/components/layout-forceatlas2'

const { start, stop, kill, layoutRef } = useLayoutForceatlas2()
```
