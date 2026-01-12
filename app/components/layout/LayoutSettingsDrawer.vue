<script setup lang="ts">
import { useSettingsTheme } from '~/composables/settings/useSettingsTheme'

defineOptions({
  name: 'LayoutSettingsDrawer'
})

const { t } = useI18n()
const { settings: settingsThemeData, theme: themeConfig, color: colorConfig, direction: directionConfig, layout: layoutConfig, breadcrumb: breadcrumbConfig, tabs: tabsConfig } = useSettingsTheme()

const props = defineProps<{
  open: boolean
}>()

const emit = defineEmits<{
  'update:open': [value: boolean]
}>()

const settingsDrawerOpen = computed({
  get: () => props.open,
  set: (value) => emit('update:open', value)
})
</script>

<template>
  <ClientOnly>
    <USlideover
      v-model:open="settingsDrawerOpen"
      side="right"
      inset
      :title="t('nav.settingsTheme')"
    >
      <template #body>
        <div class="space-y-6">
          <!-- 主题模式 -->
          <UCard>
            <template #header>
              <h3 class="text-lg font-semibold text-gray-900 dark:text-gray-100">
                {{ t('common.theme') }}
              </h3>
            </template>

            <div class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  主题模式
                </label>
                <div class="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <button
                    v-for="option in themeConfig.options.value"
                    :key="option.value"
                    type="button"
                    class="flex flex-col items-center gap-2 p-4 border-2 rounded-lg transition-all"
                    :class="themeConfig.getClass(option.value)"
                    @click="themeConfig.onChange(option.value)"
                  >
                    <UIcon
                      :name="option.icon"
                      class="w-6 h-6"
                    />
                    <span class="text-sm font-medium">{{ option.label }}</span>
                  </button>
                </div>
              </div>

              <USeparator />

              <div>
                <p class="text-sm text-gray-600 dark:text-gray-400">
                  当前主题: {{ themeConfig.currentLabel }}
                </p>
                <p class="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  实际显示: {{ themeConfig.currentDisplay }}
                </p>
              </div>
            </div>
          </UCard>

          <!-- 主题颜色 -->
          <UCard>
            <template #header>
              <h3 class="text-lg font-semibold text-gray-900 dark:text-gray-100">
                主题颜色
              </h3>
            </template>

            <div class="space-y-4">
              <div class="grid grid-cols-5 gap-3">
                <button
                  v-for="option in colorConfig.options.value"
                  :key="option.value"
                  type="button"
                  class="relative flex items-center justify-center w-12 h-12 rounded-lg transition-all"
                  :class="[option.color, colorConfig.getClass(option.value)]"
                  :title="option.label"
                  @click="colorConfig.onChange(option.value)"
                >
                  <UIcon
                    v-if="settingsThemeData.color === option.value"
                    name="i-lucide-check"
                    class="w-5 h-5 text-white"
                  />
                </button>
              </div>
            </div>
          </UCard>

          <!-- 主题方向 -->
          <UCard>
            <template #header>
              <h3 class="text-lg font-semibold text-gray-900 dark:text-gray-100">
                主题方向
              </h3>
            </template>

            <div class="space-y-4">
              <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  v-for="option in directionConfig.options.value"
                  :key="option.value"
                  type="button"
                  class="flex items-center gap-3 p-4 border-2 rounded-lg transition-all"
                  :class="directionConfig.getClass(option.value)"
                  @click="directionConfig.onChange(option.value)"
                >
                  <UIcon
                    :name="option.icon"
                    class="w-5 h-5"
                  />
                  <span class="text-sm font-medium">{{ option.label }}</span>
                </button>
              </div>
            </div>
          </UCard>

          <!-- 侧边栏布局 -->
          <UCard>
            <template #header>
              <h3 class="text-lg font-semibold text-gray-900 dark:text-gray-100">
                侧边栏布局
              </h3>
            </template>

            <div class="space-y-4">
              <div class="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <button
                  v-for="option in layoutConfig.options.value"
                  :key="option.value"
                  type="button"
                  class="flex flex-col items-center gap-2 p-4 border-2 rounded-lg transition-all"
                  :class="layoutConfig.getClass(option.value)"
                  @click="layoutConfig.onChange(option.value)"
                >
                  <UIcon
                    :name="option.icon"
                    class="w-6 h-6"
                  />
                  <span class="text-sm font-medium">{{ option.label }}</span>
                </button>
              </div>
            </div>
          </UCard>

          <!-- 面包屑显示 -->
          <UCard>
            <template #header>
              <h3 class="text-lg font-semibold text-gray-900 dark:text-gray-100">
                面包屑显示
              </h3>
            </template>

            <div class="space-y-4">
              <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  v-for="option in breadcrumbConfig.options.value"
                  :key="String(option.value)"
                  type="button"
                  class="flex items-center gap-3 p-4 border-2 rounded-lg transition-all"
                  :class="breadcrumbConfig.getClass(option.value)"
                  @click="breadcrumbConfig.onChange(option.value)"
                >
                  <UIcon
                    :name="option.icon"
                    class="w-5 h-5"
                  />
                  <span class="text-sm font-medium">{{ option.label }}</span>
                </button>
              </div>
            </div>
          </UCard>

          <!-- 多页签功能 -->
          <UCard>
            <template #header>
              <h3 class="text-lg font-semibold text-gray-900 dark:text-gray-100">
                {{ t('common.tabs') }}
              </h3>
            </template>

            <div class="space-y-4">
              <div class="flex items-center justify-between">
                <div>
                  <label class="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    {{ t('common.tabs') }}
                  </label>
                  <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">
                    是否显示多页签功能
                  </p>
                </div>
                <USwitch
                  :model-value="settingsThemeData.tabs"
                  @update:model-value="tabsConfig.onChange"
                />
              </div>
            </div>
          </UCard>
        </div>
      </template>
    </USlideover>
  </ClientOnly>
</template>

