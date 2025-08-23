/** * @file App.vue * @description 应用根组件，包含全局导航和路由视图 * @author LXW * @created
2025-08-23 */

<script setup lang="ts">
import { RouterView } from 'vue-router'
import FixNav from './views/fixnav.vue'

/**
 * @component App
 * @description 应用根组件，提供全局布局结构
 * @props 无
 * @emits 无
 */
</script>

<template>
  <div class="app-container">
    <!-- 全局导航组件 -->
    <FixNav>
      <!-- 路由视图，根据当前路由显示对应组件 -->
      <RouterView />
    </FixNav>
  </div>
</template>

<style>
/* ========== 全局样式 ========== */
html,
body {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  font-family: 'PingFang SC';
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* ========== 应用根元素样式 ========== */
/* 应用根元素默认背景颜色 */
.app-container {
  width: 100%;
  min-height: 100vh;
  background: #e0ebff;
  position: relative;
}
</style>
