import { restFetch } from '@vunk/shared/fetch'
import defaultData from './data.json'

restFetch.baseURL = 'https://llm.geosophon.com/api'

export async function readGraph (datasetId = '27c8ed94-cf5d-11f0-8833-1e126fbaeace') {
  return restFetch.request({
    method: 'GET',
    url: `/dataset/${datasetId}/graph`,
    headers: {
      Authorization: 'Authorization: Bearer user-d60a0d0f3aed46f8db842da0c63004d5',
    },
  }).catch(() => {
    return { data: defaultData }
  }).then((res) => {
    return res.data as {
      nodes: Node[]
      links: Link[]
    }
  })
}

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
