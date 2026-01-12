<script setup lang="ts">
import { useAppSidebar } from '~/composables/layout/useAppSidebar'
import { useAppBreadcrumb } from '~/composables/layout/useAppBreadcrumb'

defineOptions({
  name: 'LayoutSidebar'
})

const { settings } = useAppSettings()
const { navigationMenuItems } = useAppSidebar()
const { breadcrumbItems } = useAppBreadcrumb()
const { user } = useAuth()

const showTabs = computed(() => {
  return settings.value.tabs
})

defineProps<{
  onSearchClick: () => void
  onSettingsClick: () => void
}>()
</script>

<template>
  <UDashboardGroup>
    <UDashboardSidebar
      collapsible
      resizable
    >
      <template #header="{ collapsed }">
        <AppLogo
          v-if="!collapsed"
          class="h-5 w-auto shrink-0"
        />
        <UIcon
          v-else
          name="i-simple-icons-nuxtdotjs"
          class="size-5 text-primary mx-auto"
        />
      </template>

      <template #default="{ collapsed }">
        <UButton
          :label="collapsed ? undefined : 'Search...'"
          icon="i-lucide-search"
          color="neutral"
          variant="outline"
          block
          :square="collapsed"
          @click="onSearchClick"
        >
          <template
            v-if="!collapsed"
            #trailing
          >
            <div class="flex items-center gap-0.5 ms-auto">
              <UKbd
                value="meta"
                variant="subtle"
              />
              <UKbd
                value="K"
                variant="subtle"
              />
            </div>
          </template>
        </UButton>

        <UNavigationMenu
          :collapsed="collapsed"
          :items="navigationMenuItems[0]"
          orientation="vertical"
        />
      </template>

      <template #footer="{ collapsed }">
        <UButton
          :avatar="{
            src: user?.avatar || undefined
          }"
          :label="collapsed ? undefined : user?.name || '用户'"
          color="neutral"
          variant="ghost"
          class="w-full"
          :block="collapsed"
        />
      </template>
    </UDashboardSidebar>

    <UDashboardPanel>
      <template #header>
        <UDashboardNavbar>
          <template #left>
            <div class="flex items-center gap-4">
              <UDashboardSidebarCollapse variant="subtle" />
              <UBreadcrumb
                v-if="settings.breadcrumb"
                :items="breadcrumbItems"
              />
            </div>
          </template>

          <template #center>
            <UDashboardSearch>
              <template #button>
                <UDashboardSearchButton @click="onSearchClick" />
              </template>
            </UDashboardSearch>
          </template>

          <template #right>
            <UDashboardToolbar :ui="{ root: 'border-b border-0' }">
              <LayoutToolbar
                :on-settings-click="onSettingsClick"
                :on-search-click="onSearchClick"
              />
            </UDashboardToolbar>
          </template>
        </UDashboardNavbar>

        <LayoutAppTabs v-if="showTabs" />
      </template>

      <template #body>
        <div class="p-4">
          <slot />
        </div>
      </template>
    </UDashboardPanel>
  </UDashboardGroup>
</template>
