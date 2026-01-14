import { restFetch } from '@vunk/shared/fetch'

restFetch.baseURL = 'http://localhost:8081/api'

export async function readGraph (datasetId = '057e5506-a8d6-11f0-91c2-0242ac12000a') {
  return restFetch.request({
    method: 'GET',
    url: `/dataset/${datasetId}/graph`,
    headers: {
      // Authentication: 'Bearer user-e961957295ae0a69b0563d334ba7bdc6',
      Authorization: 'eyJ1c2VybmFtZSI6ImFkbWluIiwiaWQiOiJmMGRkOGY3MS1lNGVlLTExZWUtOGM4NC1hOGExNTk1ODAxYWIiLCJlbWFpbCI6IiIsInR5cGUiOiJVU0VSIn0:1vfqIJ:b4ulJSRcO3JPouEALvU0AkePHTmCVABG1s4mxOs3c20',
    },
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
