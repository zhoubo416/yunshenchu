# 中后台管理系统基座

基于 Nuxt UI 的中后台管理系统基座，开箱即用的企业级前端解决方案。

## 功能特性

- ✅ **菜单导航** - 侧边栏菜单、顶部导航、面包屑导航
- ✅ **设置系统** - 主题切换、布局模式、多页签开关
- ✅ **模式切换** - 支持浅色、深色和跟随系统
- ✅ **国际化** - 内置中英文支持，易于扩展
- ✅ **TypeScript** - 完整的类型支持
- ✅ **Tailwind CSS** - 基于 Tailwind 的样式系统
- ✅ **代码可维护** - 清晰的代码结构和组件化设计

## 技术栈

- [Nuxt 4](https://nuxt.com/) - 全栈 Vue 框架
- [Nuxt UI](https://ui.nuxt.com/) - 基于 Tailwind CSS 的 UI 组件库
- [TypeScript](https://www.typescriptlang.org/) - 类型安全
- [@nuxtjs/i18n](https://i18n.nuxtjs.org/) - 国际化支持
- [Tailwind CSS](https://tailwindcss.com/) - 实用优先的 CSS 框架

## 快速开始

### 安装依赖

```bash
pnpm install
```

### 开发

```bash
pnpm dev
```

访问 http://localhost:3000

### 构建

```bash
pnpm build
```

### 预览生产构建

```bash
pnpm preview
```

## 项目结构

```
app/
├── assets/          # 静态资源
│   └── css/         # 样式文件
├── components/      # 组件
│   └── layout/      # 布局组件
│       ├── AppSidebar.vue    # 侧边栏菜单
│       ├── AppHeader.vue     # 顶部导航
│       ├── AppBreadcrumb.vue # 面包屑
│       └── AppTabs.vue       # 多页签
├── composables/     # 组合式函数
│   ├── useAppSettings.ts     # 应用设置
│   ├── useMenu.ts            # 菜单管理
│   └── useTabs.ts            # 页签管理
├── layouts/         # 布局
│   └── admin.vue    # 管理后台布局
├── locales/         # 国际化文件
│   ├── zh-CN.json   # 中文
│   └── en-US.json   # 英文
├── pages/           # 页面
│   ├── dashboard.vue          # 仪表盘
│   ├── users.vue              # 用户管理
│   └── settings/              # 设置页面
│       ├── general.vue        # 通用设置
│       └── theme.vue          # 主题设置
└── types/           # 类型定义
    └── index.ts     # 共享类型
```

## 核心功能

### 1. 菜单导航

菜单配置位于 `app/composables/useMenu.ts`，你可以通过修改 `defaultMenus` 来自定义菜单结构。

```typescript
// 菜单项类型
interface MenuItem {
  id: string
  label: string
  icon?: string
  path?: string
  children?: MenuItem[]
  meta?: {
    title?: string
    hideInMenu?: boolean
    hideInBreadcrumb?: boolean
  }
}
```

### 2. 设置系统

应用设置通过 `useAppSettings` composable 管理，设置会自动保存到 localStorage。

- **主题设置**: 浅色、深色、跟随系统
- **布局模式**: 侧边栏、顶部、混合布局
- **多页签**: 开启/关闭多页签功能

### 3. 国际化

国际化文件位于 `app/locales/` 目录，默认支持中文和英文。添加新语言只需：

1. 在 `app/locales/` 创建新的 JSON 文件
2. 在 `nuxt.config.ts` 的 `i18n.locales` 中添加配置

### 4. 多页签

多页签功能支持：
- 自动添加页签（根据路由）
- 关闭单个页签
- 关闭其他页签
- 关闭所有页签
- 页签状态持久化（localStorage）

## 自定义配置

### 修改菜单

编辑 `app/composables/useMenu.ts` 中的 `defaultMenus` 数组。

### 修改默认设置

编辑 `app/composables/useAppSettings.ts` 中的 `defaultSettings` 对象。

### 添加新页面

在 `app/pages/` 目录下创建新的 `.vue` 文件，使用 `admin` 布局：

```vue
<script setup lang="ts">
definePageMeta({
  layout: 'admin'
})
</script>

<template>
  <div>你的页面内容</div>
</template>
```

## 开发规范

- 使用 TypeScript 编写所有代码
- 组件采用 Composition API
- 使用 Tailwind CSS 进行样式开发
- 遵循 ESLint 规则
- 保持代码结构清晰，便于维护

## 部署

查看 [Nuxt 部署文档](https://nuxt.com/docs/getting-started/deployment) 了解更多部署选项。

## License

MIT