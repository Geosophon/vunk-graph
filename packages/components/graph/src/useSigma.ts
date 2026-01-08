import type Sigma from 'sigma'
import type { InjectionKey } from 'vue'
import { inject, provide } from 'vue'

const key = 'vunk-graph-sigma' as unknown as InjectionKey<Sigma>

export function provideSigma (sigma: Sigma): void {
  provide(key, sigma)
}

export function useSigma (): Sigma {
  const sigma = inject(key)
  if (!sigma) {
    throw new Error('Sigma is not provided')
  }
  return sigma
}
