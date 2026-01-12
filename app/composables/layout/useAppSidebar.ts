import type { MenuItem } from '~/types'
import type { NavigationMenuItem } from '#ui/types'

export const useAppSidebar = () => {
  const route = useRoute()
  const { getFilteredMenus } = useMenu()

  // 将 MenuItem 转换为 UNavigationMenu 需要的格式
  const convertToNavigationItems = (items: MenuItem[]): NavigationMenuItem[] => {
    return items.map((item) => {
      const navItem: NavigationMenuItem = {
        label: item.label,
        icon: item.icon,
        to: item.path,
        value: item.id,
        type: item.children && item.children.length > 0 ? 'trigger' : 'link'
      }

      if (item.children && item.children.length > 0) {
        navItem.children = convertToNavigationItems(item.children)
    }

      return navItem
    })
  }

  // 将菜单分成两组：主菜单和设置菜单
  const navigationMenuItems = computed(() => {
    const allMenus = getFilteredMenus.value
    const mainMenus: MenuItem[] = []
    const settingsMenus: MenuItem[] = []

    allMenus.forEach((item) => {
      if (item.id === 'settings' || item.group === 'settings') {
        settingsMenus.push(item)
      } else {
        mainMenus.push(item)
      }
    })

    return [
      convertToNavigationItems(mainMenus),
      convertToNavigationItems(settingsMenus)
    ]
  })

  return {
    navigationMenuItems
  }
}
