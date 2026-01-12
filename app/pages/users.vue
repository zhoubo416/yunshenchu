<script setup lang="ts">
defineOptions({
  name: 'Users'
})

definePageMeta({
  layout: 'default',
  middleware: 'auth',
  meta: {
    requiresAuth: true,
    title: '用户管理',
    label: '用户管理',
    icon: 'i-lucide-users',
    order: 2
  }
})

const { t } = useI18n()
</script>

<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold text-gray-900 dark:text-gray-100">
          {{ t('nav.users') }}
        </h1>
        <p class="mt-2 text-gray-600 dark:text-gray-400">
          管理系统用户信息
        </p>
      </div>
      <UButton
        icon="i-lucide-plus"
        size="lg"
      >
        新增用户
      </UButton>
    </div>

    <UCard>
      <template #header>
        <div class="flex items-center justify-between">
          <h2 class="text-lg font-semibold text-gray-900 dark:text-gray-100">
            用户列表
          </h2>
          <UInput
            icon="i-lucide-search"
            placeholder="搜索用户..."
            class="w-64"
          />
        </div>
      </template>

      <UTable
        :rows="[
          { id: 1, name: '张三', email: 'zhangsan@example.com', role: '管理员', status: '启用' },
          { id: 2, name: '李四', email: 'lisi@example.com', role: '用户', status: '启用' },
          { id: 3, name: '王五', email: 'wangwu@example.com', role: '用户', status: '禁用' }
        ]"
        :columns="[
          { id: 'id', header: 'ID' },
          { id: 'name', header: '姓名' },
          { id: 'email', header: '邮箱' },
          { id: 'role', header: '角色' },
          { id: 'status', header: '状态' },
          { id: 'actions', header: '操作' }
        ]"
      >
        <template #actions-data>
          <div class="flex items-center gap-2">
            <UButton
              icon="i-lucide-edit"
              variant="ghost"
              size="xs"
            />
            <UButton
              icon="i-lucide-trash-2"
              variant="ghost"
              size="xs"
              color="error"
            />
          </div>
        </template>
      </UTable>
    </UCard>
  </div>
</template>
