import type { MenuItem } from '~/types'

// 默认菜单配置
const defaultMenus: MenuItem[] = [
  {
    id: 'dashboard',
    label: '仪表盘',
    icon: 'i-lucide-layout-dashboard',
    path: '/dashboard',
    order: 1,
    meta: {
      title: '仪表盘',
      requiresAuth: true
    }
  },
  {
    id: 'users',
    label: '用户管理',
    icon: 'i-lucide-users',
    path: '/users',
    order: 2,
    meta: {
      title: '用户管理',
      requiresAuth: true
    }
  },
  {
    id: 'settings',
    label: '系统设置',
    icon: 'i-lucide-settings',
    order: 99,
    children: [
      {
        id: 'settings-theme',
        label: '主题设置',
        path: '/settings/theme',
        order: 2,
        meta: {
          title: '主题设置',
          requiresAuth: true
        }
      }
    ]
  }
]

export const useMenu = () => {
  const menus = useState<MenuItem[]>('app-menus', () => defaultMenus)
  const { checkMenuPermission } = useRouterGuard()

  // 扁平化菜单（用于面包屑）
  const flattenMenus = (items: MenuItem[] = menus.value): MenuItem[] => {
    const result: MenuItem[] = []
    items.forEach((item) => {
      if (item.path) {
        result.push(item)
      }
      if (item.children) {
        result.push(...flattenMenus(item.children))
      }
    })
    return result
  }

  // 根据路径查找菜单项
  const findMenuItemByPath = (path: string): MenuItem | undefined => {
    return flattenMenus().find(item => item.path === path)
  }

  // 获取面包屑路径
  const getBreadcrumbs = (path: string): MenuItem[] => {
    const result: MenuItem[] = []
    const findPath = (items: MenuItem[], targetPath: string, parents: MenuItem[]): boolean => {
      for (const item of items) {
        const currentPath = [...parents, item]
        if (item.path === targetPath) {
          result.push(...currentPath)
          return true
        }
        if (item.children) {
          if (findPath(item.children, targetPath, currentPath)) {
            return true
          }
        }
      }
      return false
    }
    findPath(menus.value, path, [])
    return result
  }

  // 过滤有权限的菜单
  const filterMenusByPermission = (items: MenuItem[] = menus.value): MenuItem[] => {
    return items
      .filter((item) => {
        if (!checkMenuPermission(item)) {
          return false
        }
        if (item.meta?.hideInMenu) {
          return false
        }
        return true
      })
      .map((item) => {
        if (item.children && item.children.length > 0) {
          const filteredChildren = filterMenusByPermission(item.children)
          return {
            ...item,
            children: filteredChildren.length > 0 ? filteredChildren : undefined
          }
        }
        return item
      })
      .filter((item) => {
        if (item.children && item.children.length === 0) {
          return false
        }
        return true
      })
  }

  // 排序菜单
  const sortMenus = (items: MenuItem[]): MenuItem[] => {
    return items
      .map((item) => {
        if (item.children && item.children.length > 0) {
          return {
            ...item,
            children: sortMenus(item.children)
          }
        }
        return item
      })
      .sort((a, b) => {
        const orderA = a.order ?? 999
        const orderB = b.order ?? 999
        return orderA - orderB
      })
  }

  // 获取过滤和排序后的菜单
  const getFilteredMenus = computed(() => {
    const filtered = filterMenusByPermission()
    return sortMenus(filtered)
  })

  return {
    menus: readonly(menus),
    getFilteredMenus,
    flattenMenus,
    findMenuItemByPath,
    getBreadcrumbs
  }
}
