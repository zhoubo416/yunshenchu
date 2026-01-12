import type { TabItem } from '~/types'

const TABS_KEY = 'app-tabs'

export const useTabs = () => {
  const route = useRoute()

  // 使用 useCookie 替代 localStorage，支持 SSR
  // useCookie 会自动处理 JSON 序列化
  const tabsCookie = useCookie<TabItem[]>(TABS_KEY, {
    default: () => []
  })

  const tabs = useState<TabItem[]>(TABS_KEY, () => tabsCookie.value || [])

  // 从当前路由获取激活的页签 ID
  const activeTabId = computed(() => {
    const currentPath = route.path
    const activeTab = tabs.value.find(t => t.path === currentPath)
    return activeTab?.id || ''
  })

  // 添加页签
  const addTab = (tab: TabItem) => {
    const exists = tabs.value.find(t => t.path === tab.path)
    if (!exists) {
      tabs.value.push(tab)
      tabsCookie.value = tabs.value
    }
  }

  // 移除页签
  const removeTab = (tabId: string) => {
    const index = tabs.value.findIndex(t => t.id === tabId)
    if (index !== -1) {
      // 在删除之前先检查是否是当前激活的页签
      const isActiveTab = activeTabId.value === tabId

      // 删除页签
      tabs.value.splice(index, 1)
      tabsCookie.value = tabs.value

      // 如果关闭的是当前激活的页签，切换到上一个
      if (isActiveTab && tabs.value.length > 0) {
        const newIndex = Math.min(index, tabs.value.length - 1)
        const nextTab = tabs.value[newIndex]
        if (nextTab) {
          navigateTo(nextTab.path)
        }
      } else if (isActiveTab && tabs.value.length === 0) {
        // 如果关闭的是最后一个页签，导航到首页
        navigateTo('/')
      }
    }
  }

  // 关闭其他页签
  const closeOthers = (currentTabId: string) => {
    const currentTab = tabs.value.find(t => t.id === currentTabId)
    if (currentTab) {
      tabs.value = tabs.value.filter(t => t.id === currentTabId)
      tabsCookie.value = tabs.value
      // 导航到保留的页签
      navigateTo(currentTab.path)
    }
  }

  // 关闭所有页签
  const closeAll = () => {
    tabs.value = []
    tabsCookie.value = tabs.value
    navigateTo('/')
  }

  return {
    tabs: readonly(tabs),
    activeTabId,
    addTab,
    removeTab,
    closeOthers,
    closeAll
  }
}
