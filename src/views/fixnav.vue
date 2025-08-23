/** * @file fixnav.vue * @description 固定导航组件，提供顶部导航栏和侧边栏菜单 * @author LXW *
@created 2025-08-23 */

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

/**
 * @component FixNav
 * @description 固定导航组件，包含顶部导航栏和侧边栏菜单
 * @props 无
 * @emits 无
 */

// 图标路径常量
const breadcrumbIcon = '/src/assets/breadcrumb-icon.svg'
const userAvatar = '/src/assets/user-avatar.png'
const dropdownArrow = '/src/assets/dropdown-arrow.svg'
const projectListIcon = '/src/assets/project-list-icon.svg'
const generateIcon = '/src/assets/generate-icon.svg'
const configIcon = '/src/assets/config-icon.svg'
const knowledgeIcon = '/src/assets/knowledge-icon.svg'
const settingsIcon = '/src/assets/settings-icon.svg'

const route = useRoute()
const router = useRouter()

// 菜单展开状态
const expandedMenus = ref(new Set())

/**
 * 路由配置映射对象
 * @type {Object}
 */
const ROUTES = {
  HOME: '/',
  ANALYSIS: '/analysis',
  GAIN: '/gain',
  GENERATE: '/generate',
  NEW_PROJECT: '/newProject',
  SETTING: '/setting',
  PROJECT_LIST: '/list',
  CONFIG: '/config',
}

/**
 * 根据当前路由获取面包屑导航文本
 * @param {string} path - 当前路由路径
 * @returns {string} 面包屑导航文本
 */
const getBreadcrumb = (path: string): string => {
  // 检查是否是项目清单的子路由
  if (path.startsWith('/list/')) {
    if (path === '/list/newProject') {
      return '工作台 / 项目清单 / 创建新项目'
    }
    return '工作台 / 项目清单'
  }

  switch (path) {
    case ROUTES.HOME:
      return '工作台'
    case ROUTES.ANALYSIS:
      return '工作台 / 知识库 / 知识解析'
    case ROUTES.GAIN:
      return '工作台 / 知识库 / 资源获取'
    case ROUTES.GENERATE:
      return '工作台 / 一键生成'
    case ROUTES.SETTING:
      return '工作台 / 用户设置'
    case ROUTES.PROJECT_LIST:
      return '工作台 / 项目清单'
    case ROUTES.CONFIG:
      return '工作台 / 高级配置'
    default:
      return '工作台'
  }
}

// 计算面包屑文本
const breadcrumbText = computed(() => {
  return getBreadcrumb(route.path)
})

/**
 * 菜单项配置数组
 * @type {Array}
 */
const menuItems = [
  {
    id: 'project-list',
    label: '项目清单',
    icon: projectListIcon,
    path: '/list',
  },
  {
    id: 'generate',
    label: '一键生成',
    icon: generateIcon,
    path: '/generate',
  },
  {
    id: 'config',
    label: '高级配置',
    icon: configIcon,
    path: '/config',
  },
  {
    id: 'knowledge',
    label: '知识库',
    icon: knowledgeIcon,
    path: '/base',
    children: [
      { path: '/analysis', label: '知识解析' },
      { path: '/gain', label: '资源获取' },
    ],
  },
  {
    id: 'settings',
    label: '用户设置',
    icon: settingsIcon,
    path: '/setting',
  },
]

/**
 * 判断菜单项是否激活
 * @param {Object} item - 菜单项对象
 * @returns {boolean} 是否激活
 */
const isMenuActive = (item: any) => {
  if (route.path === item.path) {
    return true
  }

  // 特殊处理项目清单菜单：当访问子路由时也高亮
  if (item.id === 'project-list' && route.path.startsWith('/list/')) {
    return true
  }

  if (item.children) {
    return item.children.some((childRoute: any) => {
      const childPath = typeof childRoute === 'string' ? childRoute : childRoute.path
      return route.path === childPath
    })
  }

  return false
}

/**
 * 切换菜单展开状态
 * @param {string} menuId - 菜单ID
 */
const toggleMenu = (menuId: string) => {
  if (expandedMenus.value.has(menuId)) {
    expandedMenus.value.delete(menuId)
  } else {
    expandedMenus.value.add(menuId)
  }
}

/**
 * 检查子菜单项是否激活
 * @param {Object} childRoute - 子路由对象
 * @returns {boolean} 是否激活
 */
const isSubMenuActive = (childRoute: any) => {
  const childPath = typeof childRoute === 'string' ? childRoute : childRoute.path
  return route.path === childPath
}

/**
 * 处理菜单项点击事件
 * @param {Object} item - 菜单项对象
 */
const handleMenuClick = (item: any) => {
  if (item.id === 'knowledge' && item.children && item.children.length > 0) {
    toggleMenu(item.id)
  } else {
    router.push(item.path)
  }
}

/**
 * 渲染面包屑导航HTML
 * @returns {string} 面包屑HTML字符串
 */
const renderBreadcrumb = () => {
  const text = breadcrumbText.value

  if (text.includes(' / ')) {
    const parts = text.split(' / ')
    const lastPart = parts[parts.length - 1]
    const previousParts = parts.slice(0, -1).join(' / ')

    return `${previousParts} / <span class="highlight">${lastPart}</span>`
  }

  return `<span class="highlight">${text}</span>`
}
</script>

<script lang="ts">
export default {
  name: 'FixNav',
}
</script>

<template>
  <div class="layout">
    <!-- 顶部导航 - 固定在页面顶部 -->
    <header class="header">
      <div class="logo">LOGO</div>
      <div class="breadcrumb">
        <div class="breadcrumbIcon">
          <img :src="breadcrumbIcon" alt="导航图标" />
        </div>
        <span v-html="renderBreadcrumb()"></span>
      </div>
      <div class="userInfo">
        <div class="userAvatar">
          <img :src="userAvatar" alt="用户头像" />
        </div>
        <span class="userName">用户</span>
        <div class="dropdownIcon">
          <img :src="dropdownArrow" alt="下拉箭头" />
        </div>
      </div>
    </header>

    <!-- 下方内容区域 - 水平布局 -->
    <div class="layout-body">
      <!-- 侧边栏 -->
      <aside class="sidebar">
        <div v-for="item in menuItems" :key="item.id" class="sidebarMenuGroup">
          <!-- 主菜单项 -->
          <div
            :class="['sidebarItem', { highlight: isMenuActive(item) }]"
            @click="handleMenuClick(item)"
          >
            <div class="sidebarIcon">
              <img :src="item.icon" :alt="`${item.label}图标`" />
            </div>
            <span>{{ item.label }}</span>
          </div>

          <!-- 子菜单项 - 只有知识库菜单显示子菜单 -->
          <div
            v-if="item.id === 'knowledge' && item.children && expandedMenus.has(item.id)"
            class="sidebarSubmenu"
          >
            <router-link
              v-for="(child, index) in item.children"
              :key="index"
              :to="child.path"
              :class="['sidebarSubmenuItem', { highlight: isSubMenuActive(child) }]"
            >
              <span>{{ child.label }}</span>
            </router-link>
          </div>
        </div>
      </aside>

      <!-- 主内容区域 -->
      <main class="layout-main-content">
        <slot />
      </main>
    </div>
  </div>
</template>

<style scoped>
/* 主布局样式 - 垂直布局：header在上，body在下 */
.layout {
  display: flex;
  flex-direction: column;
  height: 100vh;
  width: 100%;
  min-width: 1440px;
  min-height: 900px;
}

/* 下方内容区域 - 水平布局：sidebar在左，main-content在右 */
.layout-body {
  display: flex;
  flex: 1;
  overflow: hidden;
}

/* 主内容区域样式 - 占据剩余空间 */
.layout-main-content {
  flex: 1;
  background-color: #e0ebff;
  margin: 1.5vw;
}

/* Header组件样式 */
.header {
  background-color: #ffffff;
  display: flex;
  align-items: center;
  width: 100%;
  min-width: 100%;
  max-width: 100vw;
  height: 4.375vw;
  min-height: 4.375vw;
  padding: 0;
  margin: 0;
  box-shadow: 0px 0px 0.9375vw rgba(0, 0, 0, 0.05);
  z-index: 10;
  flex-shrink: 0;
  box-sizing: border-box;
  position: relative;
  left: 0;
  right: 0;
}

.logo {
  font-size: 1.5vw;
  font-weight: 400;
  width: 13vw;
  height: 4.375vw;
  display: flex;
  align-items: center;
  justify-content: center;
}

.breadcrumb {
  flex-grow: 1;
  color: #abb0c0;
  display: flex;
  align-items: center;
  margin-left: 0.83vw;
  font-size: 1vw;
}

/* 面包屑高亮样式 - 使用深度选择器确保样式生效 */
.breadcrumb :deep(.highlight) {
  color: #2563eb !important;
  font-weight: 500;
}

/* 面包屑文本样式 */
.breadcrumb span {
  color: inherit;
}

.breadcrumbIcon {
  width: 1vw;
  height: 1vw;
  margin-right: 0.5vw;
  display: flex;
  align-items: center;
  justify-content: center;
}

.breadcrumbIcon img {
  width: 0.933vw;
  height: 0.775vw;
}

.userInfo {
  display: flex;
  align-items: center;
  gap: 0.625vw;
  margin-right: 1.5vw;
}

.userName {
  font-size: 1vw;
}

.dropdownIcon {
  width: 0.875vw;
  height: 0.875vw;
  display: flex;
  align-items: center;
  justify-content: center;
}

.dropdownIcon img {
  width: 0.6225vw;
  height: 0.363vw;
}

.userAvatar {
  width: 2.5vw;
  height: 2.5vw;
  border-radius: 50%;
  overflow: hidden;
}

.userAvatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Sidebar组件样式 */
.sidebar {
  background-color: #ffffff;
  padding-top: 0.625vw;
  width: 13vw;
  height: 100%;
  overflow-y: auto;
  flex-shrink: 0;
  scrollbar-width: thin;
  scrollbar-color: #8e93a6 transparent;
}

/* Webkit浏览器滚动条样式 */
.sidebar::-webkit-scrollbar {
  width: 0.25vw;
}

.sidebar::-webkit-scrollbar-track {
  background: transparent;
}

.sidebar::-webkit-scrollbar-thumb {
  background-color: #8e93a6;
  border-radius: 0.125vw;
}

.sidebar::-webkit-scrollbar-thumb:hover {
  background-color: #475569;
}

/* 菜单组样式 */
.sidebarMenuGroup {
  margin-bottom: 0.25vw;
}

/* 主菜单项样式 */
.sidebarItem {
  display: flex;
  align-items: center;
  padding: 0.75vw 0.625vw 0.75vw 1.75vw;
  margin: 0.5vw 0.75vw;
  border-radius: 0.625vw;
  cursor: pointer;
  color: #8e93a6;
  position: relative;
  transition: all 0.2s ease;
  user-select: none;
  outline: none;
  font-size: 0.875vw;
}

/* 激活状态 */
.sidebarItem.highlight {
  background-color: #2563eb;
  color: #ffffff;
}

/* 悬停效果 */
.sidebarItem:hover:not(.highlight) {
  background-color: #f1f5f9;
  color: #475569;
}

/* 图标样式 */
.sidebarIcon {
  width: 1vw;
  height: 1vw;
  margin-right: 0.625vw;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.sidebarIcon img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  transition: filter 0.2s ease;
}

/* 激活状态下的图标滤镜 */
.sidebarItem.highlight .sidebarIcon img {
  filter: brightness(0) invert(1);
}

/* 子菜单容器 */
.sidebarSubmenu {
  margin-left: 0;
  margin-right: 0.75vw;
  overflow: hidden;
  animation: slideDown 0.2s ease-out;
}

/* 子菜单动画 */
@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-0.5vw);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* 子菜单项样式 */
.sidebarSubmenuItem {
  display: flex;
  align-items: center;
  margin-left: 0.75vw;
  padding: 0.75vw 0.625vw 0.75vw 3.375vw;
  border-radius: 0.625vw;
  cursor: pointer;
  color: #8e93a6;
  position: relative;
  transition: all 0.2s ease;
  user-select: none;
  text-decoration: none;
  font-size: 0.8vw;
}

/* 子菜单项悬停效果 */
.sidebarSubmenuItem:hover:not(.highlight) {
  background-color: #f1f5f9;
  color: #475569;
}

/* 子菜单项激活状态 */
.sidebarSubmenuItem.highlight {
  background-color: #e0ebff;
  color: #2563eb;
  font-weight: 500;
}
</style>
