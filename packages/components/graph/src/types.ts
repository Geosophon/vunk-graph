import type Graph from 'graphology'
import type { Sigma } from 'sigma'

export type DefaultOptions = ConstructorParameters<typeof Sigma>[2]

export interface LoadEvent {
  sigma: Sigma
  graph: Graph
}
