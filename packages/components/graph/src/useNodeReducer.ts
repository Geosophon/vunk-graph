import type { NodeDisplayData } from 'sigma/types'
import type { InjectionKey } from 'vue'
import { inject, provide, shallowReactive } from 'vue'

type Middleware = (node: string, data: any) => Partial<NodeDisplayData> | null

const key = 'vunk-graph-node_reducer' as unknown as InjectionKey<{
  nodeReducer: (node: string, data: any) => Partial<NodeDisplayData> | null
  // 添加中间件函数
  addMiddleware: (middleware: Middleware) => void
  // 移除中间件函数
  removeMiddleware: (middleware: Middleware) => void
}>
export function initNodeReducer () {
  const middlewares = shallowReactive<Middleware[]>([])

  function addMiddleware (middleware: Middleware) {
    middlewares.push(middleware)
  }

  function removeMiddleware (middleware: Middleware) {
    const index = middlewares.indexOf(middleware)
    if (index > -1) {
      middlewares.splice(index, 1)
    }
  }

  function nodeReducer (node: string, data: any): Partial<NodeDisplayData> {
    let currentData = { ...data }
    for (const middleware of middlewares) {
      const res = middleware(node, currentData)
      if (res) {
        currentData = { ...currentData, ...res }
      }
    }
    return currentData
  }

  const context = {
    nodeReducer,
    addMiddleware,
    removeMiddleware,
  }

  provide(key, context)

  return context
}

export function useNodeReducer () {
  const nodeReducerContext = inject(key)
  if (!nodeReducerContext) {
    throw new Error('NodeReducer is not provided')
  }
  return nodeReducerContext
}
