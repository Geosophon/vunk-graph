import type { GraphData, Link, Node } from './types'
import raw from './graph-data.json'

/**
 * 文档示例统一使用的离线图谱数据。
 *
 * 早前这些 demo 会去请求一个内部接口（还带着写死的 token），在公开站点上
 * 既会 404 / 混合内容报错，也把内部凭据泄露给了所有人。改成直接读本地数据，
 * 示例的渲染结果和布局才稳定可复现。
 *
 * 原始数据有 1400+ 节点，三个 demo 各自跑一遍 ForceAtlas2 会明显卡顿，
 * 所以默认只取前 `limit` 个节点及其内部连边。
 */
const full = raw as unknown as GraphData

let cached: GraphData | null = null
let cachedLimit = -1

function slice (limit: number): GraphData {
  if (limit <= 0 || limit >= full.nodes.length) return full
  const nodes = full.nodes.slice(0, limit)
  const ids = new Set(nodes.map((n) => n.id))
  const links = full.links.filter((l) => ids.has(l.source) && ids.has(l.target))
  return { nodes, links }
}

export function readSampleGraph (limit = 200): Promise<GraphData> {
  if (cachedLimit !== limit) {
    cached = slice(limit)
    cachedLimit = limit
  }
  return Promise.resolve(cached as GraphData)
}

export type { GraphData, Link, Node }
