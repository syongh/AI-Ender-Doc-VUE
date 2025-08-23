import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'

//  前端
import Base from '@/Base/index.vue'
import Generate from '@/Generate/index.vue'
import Setting from '@/Setting/index.vue'
import List from '@/List/index.vue'
import Config from '@/Config/index.vue'

import analysis from '@/Base/components/analysis.vue'
import gain from '@/Base/components/gain.vue'
import newProject from '@/List/components/newProject.vue'

const routes: RouteRecordRaw[] = [
  // 前端
  {
    path: '/base',
    component: Base,
    children: [
      {
        path: '/analysis',
        component: analysis,
      },
      {
        path: '/gain',
        component: gain,
      },
    ],
  },
  {
    path: '/generate',
    component: Generate,
  },
  {
    path: '/setting',
    component: Setting,
  },
  {
    path: '/list',
    component: List,
    children: [
      {
        path: '/newProject',
        component: newProject,
      },
    ],
  },
  {
    path: '/config',
    component: Config,
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
