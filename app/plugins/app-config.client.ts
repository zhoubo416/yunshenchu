import type { AppSettings } from '~/types'

export default defineNuxtPlugin(() => {
  // 在客户端初始化时，从 cookie 读取颜色设置并更新 app.config
  const settingsCookie = useCookie<AppSettings>('app-settings')
  if (settingsCookie.value?.color) {
    const appConfig = useAppConfig()
    if (appConfig.ui?.colors) {
      appConfig.ui.colors.primary = settingsCookie.value.color
    }
  }
})
