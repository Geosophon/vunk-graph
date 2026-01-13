import type { PropType } from 'vue'
import type { EdgeFilter, NodeFilter, SearchEvent } from './types'

function defaultNodeFilter (
  node: string,
  attributes: any,
  query: string,
): boolean {
  if (!query)
    return false
  return attributes.label?.toLowerCase().includes(query.toLowerCase())
}

function defaultEdgeFilter (
  edge: string,
  attributes: any,
  query: string,
): boolean {
  if (!query)
    return false
  return attributes.label?.toLowerCase().includes(query.toLowerCase())
}

export const props = {
  /**
   * 搜索关键字
   */
  modelValue: {
    type: String,
    default: '',
  },
  /**
   * 节点过滤函数，返回 true 表示匹配
   */
  nodeFilter: {
    type: Function as PropType<NodeFilter>,
    default: defaultNodeFilter,
  },
  /**
   * 关系过滤函数，返回 true 表示匹配
   */
  edgeFilter: {
    type: Function as PropType<EdgeFilter>,
    default: defaultEdgeFilter,
  },
  /**
   * 非高亮节点在淡出时的颜色
   */
  nodeFadeColor: {
    type: String,
    default: 'rgba(0, 0, 0, 0.1)',
  },
  /**
   * 非高亮边在淡出时的颜色
   */
  edgeFadeColor: {
    type: String,
    default: 'rgba(0, 0, 0, 0.05)',
  },
  /**
   * 是否自动高亮匹配到的结果
   */
  autoHighlight: {
    type: Boolean,
    default: true,
  },
}

export const emits = {
  'update:modelValue': (val: string) => typeof val === 'string',
  'search': (_e: SearchEvent) => true,
}
