import type { CommandPaletteGroup, CommandPaletteItem } from '#ui/types'
import type { MenuItem } from '~/types'

export const useCommandPalette = () => {
  const { flattenMenus } = useMenu()
  const { t } = useI18n()

  // 将菜单项转换为命令面板项
  const convertToCommandItems = (items: MenuItem[]): CommandPaletteItem[] => {
    return items
      .filter(item => item.path) // 只包含有路径的菜单项
      .map((item) => ({
        label: item.label,
        icon: item.icon,
        to: item.path,
        description: item.meta?.title || item.label
      }))
  }

  // 命令面板分组
  const commandGroups = computed<CommandPaletteGroup[]>(() => {
    const allMenus = flattenMenus()
    const navigationItems = convertToCommandItems(allMenus)

    return [
      {
        id: 'navigation',
        label: t('commandPalette.navigation', '导航'),
        items: navigationItems
      },
      {
        id: 'actions',
        label: t('commandPalette.actions', '操作'),
        items: [
          {
            label: t('common.settings', '设置'),
            icon: 'i-lucide-settings',
            to: '/settings/theme',
            description: t('commandPalette.settingsDescription', '系统设置')
          }
        ]
      }
    ]
  })

  return {
    commandGroups
  }
}

