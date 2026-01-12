<script lang="ts" setup>
import { SegmentView } from './core'
</script>

<template>
  <SegmentView>
    <template #default="{ items, attrs }">
      <ul>
        <li
          v-for="(item, index) in items"
          :key="index"
          v-bind="attrs"
          class="vkg-label-item"
        >
          <!-- 小圆点 -->
          <span
            class="vkg-label-dot"
            :style="{ backgroundColor: item.attrs.color }"
          ></span>
          <span>{{ item.attrs.label }}</span>
        </li>
      </ul>
    </template>
  </SegmentView>
</template>

<style>
.vkg-label-item{
  display: flex;
  align-items: center;
}
.vkg-label-dot {
  display: inline-block;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  margin-right: 0.5em;
}
</style>
