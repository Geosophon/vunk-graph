/**
 * 计算节点大小
 */
export function calculateNodeSize (
  totalWeight: number = 1,
  nodeSize: {
    min: number
    max: number
    base: number
    weightMultiplier: number
  } = {
    min: 4,
    max: 14,
    base: 4,
    weightMultiplier: 0.3,
  },
): number {
  const { min, max, base, weightMultiplier } = nodeSize
  return Math.min(max, Math.max(min, base + Math.sqrt(totalWeight) * weightMultiplier))
}

/**
 * 计算链接宽度
 */
export function calculateLinkWidth (
  weight: number = 1,
  linkWidth: {
    min: number
    max: number
    weightDivider: number
  } = {
    min: 0.1,
    max: 0.6,
    weightDivider: 0.3,
  },
): number {
  const { min, max, weightDivider } = linkWidth
  return Math.min(max, Math.max(min, weight / weightDivider))
}
