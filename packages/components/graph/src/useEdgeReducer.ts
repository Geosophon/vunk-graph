import type { EdgeDisplayData } from 'sigma/types'
import type { InjectionKey } from 'vue'
import { inject, provide, shallowReactive } from 'vue'

type Middleware = (edge: string, data: any) => Partial<EdgeDisplayData> | null

const key = 'vunk-graph-edge_reducer' as unknown as InjectionKey<{
  edgeReducer: (edge: string, data: any) => Partial<EdgeDisplayData> | null
  addMiddleware: (middleware: Middleware) => void
  removeMiddleware: (middleware: Middleware) => void
}>

export function initEdgeReducer () {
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

  function edgeReducer (edge: string, data: any): Partial<EdgeDisplayData> {
    let currentData = { ...data }
    for (const middleware of middlewares) {
      const res = middleware(edge, currentData)
      if (res) {
        currentData = { ...currentData, ...res }
      }
    }
    return currentData
  }

  const context = {
    edgeReducer,
    addMiddleware,
    removeMiddleware,
  }

  provide(key, context)

  return context
}

export function useEdgeReducer () {
  const edgeReducerContext = inject(key)
  if (!edgeReducerContext) {
    throw new Error('EdgeReducer is not provided')
  }
  return edgeReducerContext
}
