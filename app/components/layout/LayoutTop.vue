<script setup lang="ts">
import { useAppSidebar } from '~/composables/layout/useAppSidebar'
import { useAppBreadcrumb } from '~/composables/layout/useAppBreadcrumb'

defineOptions({
  name: 'LayoutTop'
})

const { settings } = useAppSettings()
const { navigationMenuItems } = useAppSidebar()
const { breadcrumbItems } = useAppBreadcrumb()

const showTabs = computed(() => {
  return settings.value.tabs
})

defineProps<{
  onSearchClick: () => void
  onSettingsClick: () => void
}>()
</script>

<template>
  <div class="flex flex-col h-screen">
    <!-- 顶部菜单（最上面，中间显示） -->
    <nav class="border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shrink-0">
      <div class="flex items-center justify-between h-12 px-4">
        <AppLogo class="h-5 w-auto" />
        <div class="flex items-center gap-1">
          <UNavigationMenu
            v-if="navigationMenuItems[0] && navigationMenuItems[0].length > 0"
            :items="navigationMenuItems[0]"
            orientation="horizontal"
          />
        </div>
        <LayoutToolbar
          :on-settings-click="onSettingsClick"
          :on-search-click="onSearchClick"
        />
      </div>
    </nav>

    <!-- 顶部导航栏 -->
    <header
      v-if="settings.breadcrumb"
      class="h-12 border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shrink-0"
    >
      <div class="flex items-center justify-between h-full px-2">
        <div class="flex items-center gap-4">
          <UBreadcrumb
            :items="breadcrumbItems"
            separator-icon="i-lucide-arrow-right"
          >
            <template #separator>
              <span class="mx-2 text-muted">/</span>
            </template>
          </UBreadcrumb>
        </div>
      </div>
    </header>

    <!-- 页签栏 -->
    <LayoutAppTabs v-if="showTabs" />

    <!-- 内容区 -->
    <main class="flex-1 overflow-auto p-4">
      <slot />
    </main>
  </div>
</template>

