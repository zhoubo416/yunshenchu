<script setup lang="ts">
import { useCommandPalette } from '~/composables/layout/useCommandPalette'

defineOptions({
  name: 'LayoutCommandPalette'
})

const { commandGroups } = useCommandPalette()

const props = defineProps<{
  open: boolean
}>()

const emit = defineEmits<{
  'update:open': [value: boolean]
}>()

const commandPaletteOpen = computed({
  get: () => props.open,
  set: (value) => emit('update:open', value)
})
</script>

<template>
  <ClientOnly>
    <UModal
      :model-value="commandPaletteOpen"
      :ui="{ content: 'w-full max-w-2xl' }"
      @update:model-value="commandPaletteOpen = $event"
    >
      <template #body>
        <UCommandPalette
          :groups="commandGroups"
          @update:model-value="(item) => {
            if (item?.to) {
              navigateTo(item.to)
              commandPaletteOpen = false
            }
          }"
        />
      </template>
    </UModal>
  </ClientOnly>
</template>

