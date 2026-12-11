<template>
  <ConfigProvider :locale="zhCN">
    <div class="layout">
      <header class="layout-header">
        <div class="layout-header-inner">
          <div class="layout-header-main">
            <Link href="/zh-CN" class="layout-header-brand">
              <span class="layout-header-logo">◈</span>
              <span class="layout-header-title">@vunk/graph</span>
            </Link>
            <LayoutNav />
          </div>

          <div class="layout-header-actions">
            <a
              class="github-link"
              href="https://github.com/Geosophon/vunk-graph"
              target="_blank"
              rel="noopener noreferrer"
              title="GitHub"
              aria-label="GitHub"
            >
              <svg viewBox="0 0 16 16" width="20" height="20" fill="currentColor" aria-hidden="true">
                <path
                  d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"
                />
              </svg>
            </a>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main class="layout-main">
        <slot />
      </main>
    </div>
  </ConfigProvider>
</template>

<script lang="ts" setup>
import 'element-plus/dist/index.css'
import 'vike-vue-content/index.css'
import 'uno.css'
import { ConfigProvider } from 'vike-vue-content/components/config-provider'
import { LayoutNav } from 'vike-vue-content/components/layout-nav'
import { Link } from 'vike-vue-content/components/link'
import { ThemeToggle } from 'vike-vue-content/components/theme-toggle'
import { zhCN } from 'vike-vue-content/locale'
import { useTheme } from 'vike-vue-content/composables/theme'

useTheme()
</script>

<style scoped>
.layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.layout-header {
  position: sticky;
  top: 0;
  z-index: 40;
  background-color: color-mix(in srgb, var(--color-bg) 80%, transparent);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--color-border);
}

.layout-header-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1.5rem;
  padding: 0.75rem 1.5rem;
  max-width: 1400px;
  margin: 0 auto;
  width: 100%;
}

.layout-header-main {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  min-width: 0;
  flex: 1;
}

.layout-header-brand {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  text-decoration: none;
  color: inherit;
  flex-shrink: 0;
}

.layout-header-logo {
  font-size: 1.25rem;
  color: var(--color-primary);
  line-height: 1;
}

.layout-header-title {
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--color-text);
  white-space: nowrap;
}

.layout-header-actions {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
}

.github-link {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px;
  border-radius: var(--radius);
  color: var(--color-text-muted);
  transition: color 0.2s ease, background-color 0.2s ease;
}

.github-link:hover {
  color: var(--color-text);
  background-color: var(--color-surface-elevated);
}

.layout-main {
  flex: 1;
  padding: 2rem;
  max-width: 1400px;
  margin: 0 auto;
  width: 100%;
}

@media (max-width: 768px) {
  .layout-main {
    padding: 1rem;
    padding-top: 0;
  }
}
</style>

<style>
:root {
  --vvc-header-height: 57px;
}
</style>
