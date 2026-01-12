<script setup lang="ts">
import { useAppSidebar } from '~/composables/layout/useAppSidebar'
import { useAppBreadcrumb } from '~/composables/layout/useAppBreadcrumb'

defineOptions({
  name: 'LayoutMix'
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
    <!-- 顶部导航栏 -->
    <header class="h-16 border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shrink-0">
      <div class="flex items-center justify-between h-full px-4">
        <div class="flex items-center gap-4">
          <AppLogo class="h-5 w-auto" />
          <UBreadcrumb
            v-if="settings.breadcrumb"
            :items="breadcrumbItems"
          />
        </div>

        <LayoutToolbar
          :on-settings-click="onSettingsClick"
          :on-search-click="onSearchClick"
        />
      </div>
    </header>

    <!-- 混合布局主体 -->
    <div class="flex flex-1 overflow-hidden">
      <!-- 左侧边栏 -->
      <aside class="w-64 border-r border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shrink-0 overflow-y-auto">
        <div class="p-4">
          <UButton
            label="Search..."
            icon="i-lucide-search"
            color="neutral"
            variant="outline"
            block
            @click="onSearchClick"
          />

          <div class="mt-4">
            <UNavigationMenu
              :items="navigationMenuItems[0]"
              orientation="vertical"
            />
          </div>
        </div>
      </aside>

      <!-- 右侧内容区 -->
      <div class="flex-1 flex flex-col overflow-hidden">
        <!-- 页签栏 -->
        <LayoutAppTabs v-if="showTabs" />

        <!-- 内容区 -->
        <main class="flex-1 overflow-auto p-4">
          <slot />
        </main>
      </div>
    </div>
  </div>
</template>

