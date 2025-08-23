/**
 * @file index.ts
 * @description Vue路由配置文件，定义应用的路由结构和组件映射
 * @author LXW
 * @created 2025-08-23
 */

import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'

// 导入页面组件
import Base from '@/Base/index.vue'
import Generate from '@/Generate/index.vue'
import Setting from '@/Setting/index.vue'
import List from '@/List/index.vue'
import Config from '@/Config/index.vue'

// 导入子组件
import analysis from '@/Base/components/analysis.vue'
import gain from '@/Base/components/gain.vue'
import newProject from '@/List/components/newProject.vue'

/**
 * 应用路由配置数组
 * @type {RouteRecordRaw[]}
 */
const routes: RouteRecordRaw[] = [
  // 基础页面路由
  {
    path: '/base',
    component: Base,
    children: [
      {
        path: '/analysis',
        component: analysis, // 知识解析页面组件
      },
      {
        path: '/gain',
        component: gain, // 资源获取页面组件
      },
    ],
  },
  // 一键生成页面路由
  {
    path: '/generate',
    component: Generate,
  },
  // 用户设置页面路由
  {
    path: '/setting',
    component: Setting,
  },
  // 项目清单页面路由
  {
    path: '/list',
    component: List,
    children: [
      {
        path: 'newProject',
        component: newProject, // 新建项目组件
      },
    ],
  },
  // 高级配置页面路由
  {
    path: '/config',
    component: Config,
  },
]

/**
 * 创建Vue路由实例
 * @returns {Router} 路由实例
 */
const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
