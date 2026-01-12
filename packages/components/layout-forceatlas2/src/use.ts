import type { ForceAtlas2Settings } from 'graphology-layout-forceatlas2'
import type { InjectionKey, Ref } from 'vue'
import { useGraph } from '@vunk-graph/composables'
import forceAtlas2 from 'graphology-layout-forceatlas2'
import FA2Layout from 'graphology-layout-forceatlas2/worker'
import { inject, onBeforeUnmount, provide, shallowRef } from 'vue'

const key = 'vunk-graph-layout-forceatlas2' as unknown as InjectionKey<{
  start: () => void
  stop: () => void
  kill: () => void
  layoutRef: Ref<FA2Layout | null>
}>

export function initLayoutForceatlas2 (props: { settings?: ForceAtlas2Settings } = {}) {
  const graph = useGraph()

  const layoutRef = shallowRef<FA2Layout | null>(null)

  function start () {
    const sensibleSettings = forceAtlas2.inferSettings(graph)
    layoutRef.value = new FA2Layout(graph, {
      settings: {
        ...sensibleSettings,
        ...props.settings,
      },
    })
    layoutRef.value.start()
  }

  function stop () {
    layoutRef.value?.stop()
  }
  function kill () {
    layoutRef.value?.kill()
  }

  onBeforeUnmount(() => {
    layoutRef.value?.kill()
  })

  provide(key, {
    start,
    stop,
    kill,
    layoutRef,
  })

  return {
    start,
    stop,
    kill,
  }
}

export function useLayoutForceatlas2 () {
  const instance = inject(key)
  if (!instance) {
    throw new Error('useLayoutForceatlas2 must be used after provideLayoutForceatlas2')
  }
  return instance
}
