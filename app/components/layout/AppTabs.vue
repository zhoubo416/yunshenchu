<script setup lang="ts">
import { useAppTabsHandler } from '~/composables/layout/useAppTabsHandler'

defineOptions({
  name: 'AppTabs'
})

const {
  tabs,
  handleTabClick,
  handleCloseTab,
  getDropdownItems,
  getTabClass
} = useAppTabsHandler()
</script>

<template>
  <div
    v-if="tabs.length > 0"
    class="border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900"
  >
    <div class="flex items-center gap-0 overflow-x-auto">
      <div
        v-for="tab in tabs"
        :key="tab.id"
        class="group relative flex items-center gap-1 min-w-0 px-2 py-1.5 text-sm cursor-pointer border-b-2 transition-colors"
        :class="getTabClass(tab.id)"
        @click="handleTabClick(tab)"
      >
        <UIcon
          v-if="tab.icon"
          :name="tab.icon"
          class="w-4 h-4 shrink-0"
        />
        <span class="truncate">{{ tab.title }}</span>
        <div class="flex items-center gap-0 shrink-0 relative">
          <UButton
            v-if="tab.closable"
            icon="i-lucide-x"
            variant="ghost"
            size="xs"
            class="hidden group-hover:block transition-opacity h-4 w-4 p-0"
            @click.stop="handleCloseTab(tab.id, $event)"
          />
          <UDropdownMenu
            v-if="tabs.length > 1"
            :items="getDropdownItems(tab.id)"
          >
            <UButton
              icon="i-lucide-more-vertical"
              variant="ghost"
              size="xs"
              class="opacity-0 group-hover:opacity-100 transition-opacity h-4 w-4 p-0"
              @click.stop
            />
          </UDropdownMenu>
        </div>
      </div>
    </div>
  </div>
</template>
