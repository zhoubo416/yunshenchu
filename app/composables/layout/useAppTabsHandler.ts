import type { TabItem } from '~/types'

export const useAppTabsHandler = () => {
  const { tabs, activeTabId, removeTab, closeOthers, closeAll, addTab } = useTabs()
  const route = useRoute()
  const { t } = useI18n()

  // 监听路由变化，自动添加页签
  watch(() => route.path, (path) => {
    const { findMenuItemByPath } = useMenu()
    const menuItem = findMenuItemByPath(path)

    if (menuItem && menuItem.path) {
      const tab: TabItem = {
        id: `${menuItem.id}-${Date.now()}`,
        title: menuItem.label,
        path: menuItem.path,
        icon: menuItem.icon,
        closable: path !== '/'
      }
      addTab(tab)
    }
  }, { immediate: true })

  const handleTabClick = (tab: TabItem) => {
    navigateTo(tab.path)
  }

  const handleCloseTab = (tabId: string, event?: MouseEvent) => {
    if (event) {
      event.stopPropagation()
    }
    removeTab(tabId)
  }

  const handleCloseOthers = (tabId: string) => {
    closeOthers(tabId)
  }

  const handleCloseAll = () => {
    closeAll()
  }

  const getDropdownItems = (tabId: string) => {
    return [[
      {
        label: t('common.closeOthers'),
        onSelect: () => handleCloseOthers(tabId),
        disabled: tabs.value.length === 1
      },
      {
        label: t('common.closeAll'),
        onSelect: handleCloseAll
      }
    ]]
  }

  const getTabClass = (tabId: string) => {
    return tabId === activeTabId.value
      ? 'border-primary-500 text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/20'
      : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-800'
  }

  return {
    tabs,
    activeTabId,
    handleTabClick,
    handleCloseTab,
    handleCloseOthers,
    handleCloseAll,
    getDropdownItems,
    getTabClass
  }
}
