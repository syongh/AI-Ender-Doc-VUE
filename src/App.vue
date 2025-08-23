<script setup lang="ts">
import { RouterView } from 'vue-router'
import FixNav from './views/fixnav.vue'
</script>

<template>
  <div class="app-container">
    <FixNav>
      <RouterView />
    </FixNav>
  </div>
</template>

<style>
/* 全局样式 */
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

/* 应用根元素  默认背景颜色 */
.app-container {
  width: 100%;
  min-height: 100vh;
  background: #e0ebff;
  position: relative;
}
</style>
