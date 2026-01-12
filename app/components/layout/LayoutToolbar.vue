<script setup lang="ts">
import { useAppHeader } from '~/composables/layout/useAppHeader'
import * as locales from '@nuxt/ui/locale'

defineOptions({
  name: 'LayoutToolbar'
})

const {
  locale,
  handleLocaleChange
} = useAppHeader()

const currentLocale = computed({
  get: () => locale.value,
  set: value => handleLocaleChange(value)
})

defineProps<{
  onSettingsClick: () => void
  onSearchClick: () => void
}>()
</script>

<template>
  <div class="flex items-center gap-2">
    <UButton
      icon="i-lucide-search"
      variant="ghost"
      @click="onSearchClick"
    />
    <ULocaleSelect
      v-model="currentLocale"
      :locales="Object.values(locales)"
      class="w-48"
    />
    <UColorModeSelect />
    <UButton
      icon="i-lucide-settings"
      variant="ghost"
      :aria-label="$t('common.settings')"
      @click="onSettingsClick"
    />
  </div>
</template>
