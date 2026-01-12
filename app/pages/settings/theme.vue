<script setup lang="ts">
import { useSettingsTheme } from '~/composables/settings/useSettingsTheme'

defineOptions({
  name: 'SettingsTheme'
})

definePageMeta({
  layout: 'default',
  middleware: 'auth',
  meta: {
    requiresAuth: true,
    title: '主题设置',
    label: '主题设置',
    order: 1
  }
})

const { t } = useI18n()
const { settings, theme, color, direction, layout, breadcrumb, tabs } = useSettingsTheme()
</script>

<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-2xl font-bold text-gray-900 dark:text-gray-100">
        {{ t('nav.settingsTheme') }}
      </h1>
      <p class="mt-2 text-gray-600 dark:text-gray-400">
        主题和外观设置
      </p>
    </div>

    <UCard>
      <template #header>
        <h2 class="text-lg font-semibold text-gray-900 dark:text-gray-100">
          {{ t('common.theme') }}
        </h2>
      </template>

      <div class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
            主题模式
          </label>
          <div class="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <button
              v-for="option in theme.options.value"
              :key="option.value"
              type="button"
              class="flex flex-col items-center gap-2 p-4 border-2 rounded-lg transition-all"
              :class="theme.getClass(option.value)"
              @click="theme.onChange(option.value)"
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
            当前主题: {{ theme.currentLabel }}
          </p>
          <p class="text-sm text-gray-600 dark:text-gray-400 mt-1">
            实际显示: {{ theme.currentDisplay }}
          </p>
        </div>
      </div>
    </UCard>

    <!-- 主题颜色 -->
    <UCard>
      <template #header>
        <h2 class="text-lg font-semibold text-gray-900 dark:text-gray-100">
          主题颜色
        </h2>
      </template>

      <div class="space-y-4">
        <div class="grid grid-cols-5 gap-3">
          <button
            v-for="option in color.options.value"
            :key="option.value"
            type="button"
            class="relative flex items-center justify-center w-12 h-12 rounded-lg transition-all"
            :class="[option.color, color.getClass(option.value)]"
            :title="option.label"
            @click="color.onChange(option.value)"
          >
            <UIcon
              v-if="settings.color === option.value"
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
        <h2 class="text-lg font-semibold text-gray-900 dark:text-gray-100">
          主题方向
        </h2>
      </template>

      <div class="space-y-4">
        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <button
            v-for="option in direction.options.value"
            :key="option.value"
            type="button"
            class="flex items-center gap-3 p-4 border-2 rounded-lg transition-all"
            :class="direction.getClass(option.value)"
            @click="direction.onChange(option.value)"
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
        <h2 class="text-lg font-semibold text-gray-900 dark:text-gray-100">
          侧边栏布局
        </h2>
      </template>

      <div class="space-y-4">
        <div class="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <button
            v-for="option in layout.options.value"
            :key="option.value"
            type="button"
            class="flex flex-col items-center gap-2 p-4 border-2 rounded-lg transition-all"
            :class="layout.getClass(option.value)"
            @click="layout.onChange(option.value)"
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
        <h2 class="text-lg font-semibold text-gray-900 dark:text-gray-100">
          面包屑显示
        </h2>
      </template>

      <div class="space-y-4">
        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <button
            v-for="option in breadcrumb.options.value"
            :key="String(option.value)"
            type="button"
            class="flex items-center gap-3 p-4 border-2 rounded-lg transition-all"
            :class="breadcrumb.getClass(option.value)"
            @click="breadcrumb.onChange(option.value)"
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
        <h2 class="text-lg font-semibold text-gray-900 dark:text-gray-100">
          {{ t('common.tabs') }}
        </h2>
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
            :model-value="settings.tabs"
            @update:model-value="tabs.onChange"
          />
        </div>
      </div>
    </UCard>
  </div>
</template>
