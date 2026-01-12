import type { ThemeMode, ThemeColor, ThemeDirection, LayoutMode } from '~/types'

export const useSettingsTheme = () => {
  const { settings, setTheme, setColor, setDirection, setLayout, setBreadcrumb, setTabs } = useAppSettings()
  const { t } = useI18n()
  const colorMode = useColorMode()

  // 通用按钮样式函数
  const getButtonClass = (currentValue: string, value: string, activeClass = 'border-primary-500 bg-primary-50 dark:bg-primary-900/20', inactiveClass = 'border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700') => {
    return currentValue === value ? activeClass : inactiveClass
  }

  // 主题配置
  const theme: {
    options: ComputedRef<{ label: string, value: string, icon: string }[]>
    currentLabel: ComputedRef<string>
    currentDisplay: ComputedRef<string>
    onChange: (value: string) => void
    getClass: (value: string) => string } = {
    options: computed(() => [
      { label: t('theme.light'), value: 'light', icon: 'i-lucide-sun' },
      { label: t('theme.dark'), value: 'dark', icon: 'i-lucide-moon' },
      { label: t('theme.auto'), value: 'auto', icon: 'i-lucide-monitor' }
    ]),
    currentLabel: computed(() => theme.options.value.find(o => o.value === settings.value.theme)?.label || ''),
    currentDisplay: computed(() => colorMode.preference === 'dark' ? '深色' : '浅色'),
    onChange: (value: string) => setTheme(value as ThemeMode),
    getClass: (value: string) => getButtonClass(settings.value.theme, value)
  }

  // 颜色配置
  const color = {
    options: computed(() => [
      { label: '绿色', value: 'green', color: 'bg-green-500' },
      { label: '蓝色', value: 'blue', color: 'bg-blue-500' },
      { label: '紫色', value: 'purple', color: 'bg-purple-500' },
      { label: '红色', value: 'red', color: 'bg-red-500' },
      { label: '橙色', value: 'orange', color: 'bg-orange-500' },
      { label: '黄色', value: 'yellow', color: 'bg-yellow-500' },
      { label: '粉色', value: 'pink', color: 'bg-pink-500' },
      { label: '靛蓝', value: 'indigo', color: 'bg-indigo-500' },
      { label: '青色', value: 'cyan', color: 'bg-cyan-500' },
      { label: '青绿', value: 'teal', color: 'bg-teal-500' }
    ]),
    onChange: (value: string) => setColor(value as ThemeColor),
    getClass: (value: string) => settings.value.color === value ? 'ring-2 ring-offset-2 ring-primary-500' : ''
  }

  // 方向配置
  const direction = {
    options: computed(() => [
      { label: '从左到右 (LTR)', value: 'ltr', icon: 'i-lucide-arrow-right' },
      { label: '从右到左 (RTL)', value: 'rtl', icon: 'i-lucide-arrow-left' }
    ]),
    onChange: (value: string) => setDirection(value as ThemeDirection),
    getClass: (value: string) => getButtonClass(settings.value.direction || 'ltr', value)
  }

  // 布局配置
  const layout = {
    options: computed(() => [
      { label: t('layout.sidebar'), value: 'sidebar', icon: 'i-lucide-sidebar' },
      { label: t('layout.top'), value: 'top', icon: 'i-lucide-layout' },
      { label: t('layout.mix'), value: 'mix', icon: 'i-lucide-layout-grid' }
    ]),
    onChange: (value: string) => setLayout(value as LayoutMode),
    getClass: (value: string) => getButtonClass(settings.value.layout, value)
  }

  // 面包屑配置
  const breadcrumb = {
    options: computed(() => [
      { label: '显示', value: true, icon: 'i-lucide-eye' },
      { label: '隐藏', value: false, icon: 'i-lucide-eye-off' }
    ]),
    onChange: (value: boolean) => setBreadcrumb(value),
    getClass: (value: boolean) => {
      const currentValue = settings.value.breadcrumb
      const activeClass = 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
      const inactiveClass = 'border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700'
      return currentValue === value ? activeClass : inactiveClass
    }
  }

  // 多页签配置
  const tabs = {
    onChange: (value: boolean) => setTabs(value)
  }

  return {
    settings,
    theme,
    color,
    direction,
    layout,
    breadcrumb,
    tabs
  }
}
