export interface Link {
  id: string
  weight: number

  target: string
  source: string

  type: string
  description: string

  from_entity: string
  to_entity: string
}

export interface Node {
  id: string
  description: string
  name: string
  type: string
  entity_type: string
}

export interface GraphData {
  nodes: Node[]
  links: Link[]
}
