export interface SearchEvent {
  nodes: string[]
  edges: string[]
}

export type NodeFilter = (node: string, attributes: any, query: string) => boolean

export type EdgeFilter = (edge: string, attributes: any, query: string) => boolean
