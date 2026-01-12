import type { MenuItem } from '~/types'

// 路由守卫 composable
export const useRouterGuard = () => {
  const router = useRouter()
  const { isAuthenticated, hasPermission } = useAuth()

  // 检查路由权限
  const checkRoutePermission = (route: any): boolean => {
    const meta = route.meta || {}

    // 如果需要认证但未登录
    if (meta.requiresAuth && !isAuthenticated.value) {
      return false
    }

    // 检查权限
    if (meta.permissions && meta.permissions.length > 0) {
      if (!hasPermission(meta.permissions)) {
        return false
      }
    }

    return true
  }

  // 检查菜单项权限
  const checkMenuPermission = (menu: MenuItem): boolean => {
    const meta = menu.meta || {}

    // 如果需要认证但未登录
    if (meta.requiresAuth && !isAuthenticated.value) {
      return false
    }

    // 检查权限
    if (meta.permissions && meta.permissions.length > 0) {
      if (!hasPermission(meta.permissions)) {
        return false
      }
    }

    return true
  }

  // 路由守卫中间件
  const routeGuard = (to: any, from: any, next: any) => {
    if (checkRoutePermission(to)) {
      next()
    } else {
      // 无权限，重定向到登录页或首页
      next('/')
    }
  }

  return {
    checkRoutePermission,
    checkMenuPermission,
    routeGuard
  }
}
