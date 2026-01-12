<script setup lang="ts">
defineOptions({
  name: 'DefaultLayout'
})

const { settings } = useAppSettings()

const currentLayout = computed(() => {
  return settings.value.layout || 'sidebar'
})

const commandPaletteOpen = ref(false)
const settingsDrawerOpen = ref(false)

// 处理快捷键 Meta+K 打开命令面板
if (import.meta.client) {
  document.addEventListener('keydown', (e: KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault()
      commandPaletteOpen.value = true
    }
  })
}
</script>

<template>
  <div>
    <!-- 侧边栏布局 -->
    <LayoutSidebar
      v-if="currentLayout === 'sidebar'"
      :on-search-click="() => commandPaletteOpen = true"
      :on-settings-click="() => settingsDrawerOpen = true"
    >
      <slot />
    </LayoutSidebar>

    <!-- 顶部布局 -->
    <LayoutTop
      v-else-if="currentLayout === 'top'"
      :on-search-click="() => commandPaletteOpen = true"
      :on-settings-click="() => settingsDrawerOpen = true"
    >
      <slot />
    </LayoutTop>

    <!-- 混合布局 -->
    <LayoutMix
      v-else-if="currentLayout === 'mix'"
      :on-search-click="() => commandPaletteOpen = true"
      :on-settings-click="() => settingsDrawerOpen = true"
    >
      <slot />
    </LayoutMix>

    <!-- 命令面板（所有布局共用） -->
    <LayoutCommandPalette
      :open="commandPaletteOpen"
      @update:open="commandPaletteOpen = $event"
    />

    <!-- 设置侧滑框 -->
    <LayoutSettingsDrawer
      :open="settingsDrawerOpen"
      @update:open="settingsDrawerOpen = $event"
    />
  </div>
</template>
