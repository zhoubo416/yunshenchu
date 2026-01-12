// 布局模式
export type LayoutMode = 'sidebar' | 'top' | 'mix'

// 主题模式
export type ThemeMode = 'light' | 'dark' | 'auto'

// 菜单项类型
export interface MenuItem {
  id: string
  label: string
  icon?: string
  path?: string
  children?: MenuItem[]
  order?: number // 排序
  group?: string // 分组
  badge?: string | number // 徽章
  disabled?: boolean // 禁用
  meta?: {
    title?: string
    hideInMenu?: boolean
    hideInBreadcrumb?: boolean
    requiresAuth?: boolean // 需要认证
    roles?: string[] // 需要的角色
    permissions?: string[] // 需要的权限
    keepAlive?: boolean // 路由缓存
    [key: string]: any
  }
}

// 页签项类型
export interface TabItem {
  id: string
  title: string
  path: string
  closable?: boolean
  icon?: string
}

// 主题颜色
export type ThemeColor = 'green' | 'blue' | 'purple' | 'red' | 'orange' | 'yellow' | 'pink' | 'indigo' | 'cyan' | 'teal'

// 主题方向
export type ThemeDirection = 'ltr' | 'rtl'

// 应用设置
export interface AppSettings {
  theme: ThemeMode
  layout: LayoutMode
  tabs: boolean
  breadcrumb: boolean
  locale: string
  color?: ThemeColor
  direction?: ThemeDirection
}
