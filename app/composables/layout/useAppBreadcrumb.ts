import type { BreadcrumbItem } from '#ui/types'

export const useAppBreadcrumb = () => {
  const route = useRoute()
  const { getBreadcrumbs } = useMenu()

  // 转换为 UBreadcrumb 需要的格式
  const breadcrumbItems = computed<BreadcrumbItem[]>(() => {
    const menuItems = getBreadcrumbs(route.path)
    const items: BreadcrumbItem[] = [
      {
        label: '首页',
        to: '/'
      }
    ]

    menuItems.forEach((item) => {
      items.push({
        label: item.label,
        to: item.path
      })
    })

    return items
  })

  return {
    breadcrumbItems
  }
}
