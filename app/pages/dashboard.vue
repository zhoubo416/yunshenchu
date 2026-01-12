<script setup lang="ts">
defineOptions({
  name: 'Dashboard'
})

definePageMeta({
  layout: 'default',
  middleware: 'auth',
  meta: {
    requiresAuth: true,
    title: '仪表盘',
    label: '仪表盘',
    icon: 'i-lucide-layout-dashboard',
    order: 1
  }
})

const { t } = useI18n()
</script>

<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-2xl font-bold text-gray-900 dark:text-gray-100">
        {{ t('nav.dashboard') }}
      </h1>
      <p class="mt-2 text-gray-600 dark:text-gray-400">
        欢迎使用中后台管理系统
      </p>
    </div>

    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <UCard>
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-gray-600 dark:text-gray-400">总用户数</p>
            <p class="text-2xl font-bold text-gray-900 dark:text-gray-100">1,234</p>
          </div>
          <UIcon name="i-lucide-users" class="w-8 h-8 text-primary-500" />
        </div>
      </UCard>

      <UCard>
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-gray-600 dark:text-gray-400">今日访问</p>
            <p class="text-2xl font-bold text-gray-900 dark:text-gray-100">5,678</p>
          </div>
          <UIcon name="i-lucide-trending-up" class="w-8 h-8 text-primary-500" />
        </div>
      </UCard>

      <UCard>
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-gray-600 dark:text-gray-400">订单总数</p>
            <p class="text-2xl font-bold text-gray-900 dark:text-gray-100">9,012</p>
          </div>
          <UIcon name="i-lucide-shopping-cart" class="w-8 h-8 text-primary-500" />
        </div>
      </UCard>

      <UCard>
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-gray-600 dark:text-gray-400">总收入</p>
            <p class="text-2xl font-bold text-gray-900 dark:text-gray-100">¥89,012</p>
          </div>
          <UIcon name="i-lucide-dollar-sign" class="w-8 h-8 text-primary-500" />
        </div>
      </UCard>
    </div>

    <UCard>
      <template #header>
        <h2 class="text-lg font-semibold text-gray-900 dark:text-gray-100">数据概览</h2>
      </template>
      <div class="h-64 flex items-center justify-center text-gray-500 dark:text-gray-400">
        图表区域（可接入图表库）
      </div>
    </UCard>
  </div>
</template>
