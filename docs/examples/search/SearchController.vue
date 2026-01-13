<script setup lang="ts">
import type { __VkSearch } from '@vunk-graph/components/search'
import type { NormalObject } from '@vunk/shared'
import { fitViewportToNodes } from '@sigma/utils'
import { VkSearch } from '@vunk-graph/components/search'
import { useSigma } from '@vunk-graph/composables'
import { ref, shallowRef } from 'vue'

const query = ref('')
const suggestions = ref<__VkSearch.Suggestion[]>([])
const nodes = shallowRef(new Set<string>())

const sigma = useSigma()

function handleSearch (res: __VkSearch.SearchEvent) {
  nodes.value = new Set([
    ...res.matchedNodes,
    ...res.edgeExtremities,
  ])
  suggestions.value = res.suggestions
}

function querySearch (queryString: string, cb: any) {
  const results = queryString
    ? suggestions.value
      .map(s => ({ ...s, value: s.label }))
    : []
  cb(results)
}

function handleSelect (item: NormalObject) {
  query.value = item.label
  setTimeout(() => {
    fitViewportToNodes(sigma, Array.from(nodes.value), {
      animate: true,
    })
  }, 400)
}
</script>

<template>
  <div absolute top-4 left-4 z-100 bg-white p-2 rounded shadow-md w-360px>
    <el-autocomplete
      v-model="query"
      :fetch-suggestions="querySearch"
      placeholder="搜索节点或关系..."
      clearable
      class="w-full"
      @select="handleSelect"
    >
      <template #default="{ item }">
        <div sk-flex="row-between-center">
          <el-text
            :truncated="true"
            w-200px
          >
            {{ item.label }}
          </el-text>
          <el-tag>
            {{ item.type === 'node' ? '节点' : '关系' }}
          </el-tag>
        </div>
      </template>
    </el-autocomplete>
  </div>

  <VkSearch
    v-model="query"
    @search="handleSearch"
  />
</template>
