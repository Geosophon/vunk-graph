export interface Suggestion {
  id: string
  label: string
  type: 'node' | 'edge'
  attributes: any
}

export interface SearchEvent {
  matchedNodes: string[]
  matchedEdges: string[]
  suggestions: Suggestion[]
  neighborNodes: string[]
  neighborEdges: string[]
  edgeExtremities: string[]
}

export type NodeFilter = (node: string, attributes: any, query: string) => boolean

export type EdgeFilter = (edge: string, attributes: any, query: string) => boolean
