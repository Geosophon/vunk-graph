import type { InjectionKey } from 'vue'
import Graph from 'graphology'
import { inject, provide } from 'vue'

const key = 'vunk-graph' as unknown as InjectionKey<Graph>
export function initGraph (): Graph {
  const graph = new Graph()
  provide(key, graph)
  return graph
}

export function useGraph (): Graph {
  const graph = inject(key)
  if (!graph) {
    throw new Error('Graph is not provided')
  }
  return graph
}
