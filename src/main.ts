/**
 * @file main.ts
 * @description Vue应用入口文件，负责创建应用实例、配置插件和挂载应用
 * @author LXW
 * @created 2025-08-23
 */

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'

import App from './App.vue'
import router from './router/index.js'

/**
 * 创建Vue应用实例
 * @returns {App} Vue应用实例
 */
const app = createApp(App)

// 使用路由
app.use(createPinia())
app.use(router)
app.use(ElementPlus)

// 挂载应用
app.mount('#app')
