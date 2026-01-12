import type { ThemeMode } from '~/types'

export const useAppHeader = () => {
  const { settings, setTheme, setLocale } = useAppSettings()
  const { t, locale } = useI18n()

  const locales = [
    { label: '中文', value: 'zh-CN' },
    { label: 'English', value: 'en-US' }
  ]

  const themes = computed(() => [
    { label: t('theme.light'), value: 'light' },
    { label: t('theme.dark'), value: 'dark' },
    { label: t('theme.auto'), value: 'auto' }
  ])

  const currentLocaleLabel = computed(() => {
    return locales.find(l => l.value === locale.value)?.label || '中文'
  })

  const themeIcon = computed(() => {
    // 直接使用 settings.value.theme，确保 SSR 和客户端一致
    // 如果 theme 是 'auto'，默认显示 sun 图标（客户端会通过 colorMode 实际应用主题）
    return settings.value.theme === 'dark' ? 'i-lucide-moon' : 'i-lucide-sun'
  })

  const handleThemeChange = (theme: string) => {
    setTheme(theme as ThemeMode)
  }

  const handleLocaleChange = (loc: string) => {
    setLocale(loc)
  }

  return {
    settings,
    locale,
    locales,
    themes,
    currentLocaleLabel,
    themeIcon,
    handleThemeChange,
    handleLocaleChange
  }
}
