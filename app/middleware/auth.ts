// 路由认证中间件
export default defineNuxtRouteMiddleware((to) => {
  const { isAuthenticated } = useAuth()
  const { checkRoutePermission } = useRouterGuard()

  // 检查路由权限
  if (to.meta?.requiresAuth && !isAuthenticated.value) {
    // 需要认证但未登录，重定向到登录页
    return navigateTo('/')
  }

  // 检查角色和权限
  if (!checkRoutePermission(to)) {
    // 无权限，可以重定向到无权限页面
    return navigateTo('/')
  }
})
