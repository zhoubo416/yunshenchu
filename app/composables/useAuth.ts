// 权限管理 composable
// 这里是一个示例实现，实际使用时需要根据你的认证系统进行调整

export const useAuth = () => {
  // 默认用户（用于 SSR 和初始渲染）
  const defaultUser = {
    id: '1',
    name: '云深不知处～',
    roles: ['admin', 'user'],
    permissions: ['user:read', 'user:write', 'settings:read', 'settings:write']
  }

  // 使用 useCookie 替代 localStorage，支持 SSR
  // useCookie 会自动处理 JSON 序列化
  const userCookie = useCookie<any>('auth-user', {
    default: () => defaultUser
  })

  // 用户信息（实际应该从 API 或 store 获取）
  const user = useState<any>('auth-user', () => userCookie.value || defaultUser)

  // 用户角色（示例）
  const roles = computed(() => {
    return user.value?.roles || ['user']
  })

  // 用户权限（示例）
  const permissions = computed(() => {
    return user.value?.permissions || []
  })

  // 是否已登录
  const isAuthenticated = computed(() => {
    return !!user.value
  })

  // 检查是否有指定角色
  const hasRole = (role: string | string[]): boolean => {
    if (!isAuthenticated.value) return false
    const roleList = Array.isArray(role) ? role : [role]
    return roleList.some(r => roles.value.includes(r))
  }

  // 检查是否有指定权限
  const hasPermission = (permission: string | string[]): boolean => {
    if (!isAuthenticated.value) return false
    const permList = Array.isArray(permission) ? permission : [permission]
    return permList.some(p => permissions.value.includes(p))
  }

  // 检查是否有角色或权限（任一满足即可）
  const hasRoleOrPermission = (role?: string | string[], permission?: string | string[]): boolean => {
    if (role && hasRole(role)) return true
    if (permission && hasPermission(permission)) return true
    return false
  }

  // 登录
  const login = (userData: any) => {
    user.value = userData
    userCookie.value = userData
  }

  // 登出
  const logout = () => {
    user.value = null
    userCookie.value = null
  }

  return {
    user: readonly(user),
    roles,
    permissions,
    isAuthenticated,
    hasRole,
    hasPermission,
    hasRoleOrPermission,
    login,
    logout
  }
}
