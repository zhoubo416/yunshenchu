<script setup lang="ts">
defineOptions({
  name: 'App'
})

const { locale } = useI18n()
const { settings } = useAppSettings()

const title = '中后台管理系统'
const description = '基于 Nuxt UI 的中后台管理系统基座'

useHead({
  meta: [
    { name: 'viewport', content: 'width=device-width, initial-scale=1' }
  ],
  link: [
    { rel: 'icon', href: '/favicon.ico' }
  ],
  htmlAttrs: {
    'lang': computed(() => locale.value),
    'data-primary-color': computed(() => settings.value.color || 'green'),
    'dir': computed(() => settings.value.direction || 'ltr')
  }
})

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description
})

// 初始化时应用颜色和方向设置
if (import.meta.client) {
  const root = document.documentElement
  if (settings.value.color) {
    root.setAttribute('data-primary-color', settings.value.color)
  }
  if (settings.value.direction) {
    root.setAttribute('dir', settings.value.direction)
  }
}
</script>

<template>
  <UApp>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>
