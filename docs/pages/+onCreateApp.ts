import type { OnCreateAppSync } from 'vike-vue/types'
import { VkClientOnly } from '@vunk/core/components/client-only'
import ElementPlus, { ID_INJECTION_KEY } from 'element-plus'
import { setBaseServer } from 'vike-vue-content/shared/base'

import '#/src/styles'

export const onCreateApp: OnCreateAppSync = (pageContext) => {
  // 部署在子路径（GitHub Pages 项目站点）时，让 Link / LayoutNav 等组件拿到 base
  setBaseServer(import.meta.env.BASE_URL)

  const { app } = pageContext
  app.use(ElementPlus)
  app.provide(ID_INJECTION_KEY, {
    prefix: 1024,
    current: 0,
  })
  app.component('ClientOnly', VkClientOnly)
}
