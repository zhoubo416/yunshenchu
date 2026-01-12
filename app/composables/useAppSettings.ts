import type { AppSettings, LayoutMode, ThemeMode, ThemeColor, ThemeDirection } from '~/types'

const SETTINGS_KEY = 'app-settings'

const defaultSettings: AppSettings = {
  theme: 'auto',
  layout: 'sidebar',
  tabs: true,
  breadcrumb: true,
  locale: 'zh-CN',
  color: 'green',
  direction: 'ltr'
}

export const useAppSettings = () => {
  // 使用 useCookie 替代 localStorage，支持 SSR
  // useCookie 会自动处理 JSON 序列化
  const settingsCookie = useCookie<AppSettings>(SETTINGS_KEY, {
    default: () => defaultSettings
  })

  const settings = useState<AppSettings>(SETTINGS_KEY, () => {
    // 合并默认设置和 cookie 中的设置
    return { ...defaultSettings, ...settingsCookie.value }
  })

  // 主题设置
  const setTheme = (theme: ThemeMode) => {
    settings.value.theme = theme
    settingsCookie.value = settings.value
    updateTheme(theme)
  }

  const updateTheme = (theme: ThemeMode) => {
    if (!import.meta.client) return

    const colorMode = useColorMode()
    if (theme === 'auto') {
      colorMode.preference = 'system'
    } else {
      colorMode.preference = theme
    }
  }

  // 布局设置
  const setLayout = (layout: LayoutMode) => {
    settings.value.layout = layout
    settingsCookie.value = settings.value
  }

  // 页签设置
  const setTabs = (enabled: boolean) => {
    settings.value.tabs = enabled
    settingsCookie.value = settings.value
  }

  // 面包屑设置
  const setBreadcrumb = (enabled: boolean) => {
    settings.value.breadcrumb = enabled
    settingsCookie.value = settings.value
  }

  // 语言设置
  const setLocale = (locale: string) => {
    settings.value.locale = locale as 'zh-CN' | 'en-US'
    settingsCookie.value = settings.value
    if (import.meta.client) {
      const { setLocale: setI18nLocale } = useI18n()
      setI18nLocale(locale as 'zh-CN' | 'en-US')
    }
  }

  // 主题颜色设置
  const setColor = (color: ThemeColor) => {
    settings.value.color = color
    settingsCookie.value = settings.value
    updateColor(color)
  }

  // 初始化颜色（不刷新页面）
  const initColor = (color: ThemeColor) => {
    if (!import.meta.client) return

    // 设置 data 属性，CSS 会通过这个属性来应用对应的颜色变量
    const root = document.documentElement
    root.setAttribute('data-primary-color', color)

    // 更新 app.config
    const appConfig = useAppConfig()
    if (appConfig.ui?.colors) {
      appConfig.ui.colors.primary = color
    }
  }

  // 更新颜色（用户主动更改时调用，会刷新页面）
  const updateColor = (color: ThemeColor) => {
    if (!import.meta.client) return

    // 设置 data 属性
    const root = document.documentElement
    root.setAttribute('data-primary-color', color)

    // 更新 app.config
    const appConfig = useAppConfig()
    if (appConfig.ui?.colors) {
      appConfig.ui.colors.primary = color
    }
  }

  // 主题方向设置
  const setDirection = (direction: ThemeDirection) => {
    settings.value.direction = direction
    settingsCookie.value = settings.value
    updateDirection(direction)
  }

  const updateDirection = (direction: ThemeDirection) => {
    if (!import.meta.client) return
    // 更新 HTML 的 dir 属性
    document.documentElement.setAttribute('dir', direction)
  }

  // 初始化时应用设置（不刷新页面）
  if (import.meta.client) {
    updateTheme(settings.value.theme)
    if (settings.value.color) {
      initColor(settings.value.color)
    }
    if (settings.value.direction) {
      updateDirection(settings.value.direction)
    }
  }

  return {
    settings: readonly(settings),
    setTheme,
    setLayout,
    setTabs,
    setBreadcrumb,
    setLocale,
    setColor,
    setDirection
  }
}
