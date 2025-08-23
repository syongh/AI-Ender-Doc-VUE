/** * @file index.vue * @description 项目清单页面组件，提供项目列表展示和管理功能 * @author LXW *
@created 2025-08-23 */

<template>
  <div class="projectList">
    <!-- 根据路由显示不同内容 -->
    <router-view v-if="$route.path === '/list/newProject'" />

    <!-- 默认显示项目清单内容 -->
    <div v-else>
      <!-- 项目清单标题 -->
      <div class="projectListHeader">
        <h1>项目清单</h1>
      </div>

      <!-- 基础信息筛选区域 -->
      <div class="baseInfo">
        <!-- 基础信息标签 -->
        <div class="baseInfoItem">基础信息</div>

        <!-- 基础信息操作区域 -->
        <div class="baseOperate">
          <!-- 数据查询 -->
          <div class="dataQuery">
            <p>日期：</p>
            <input type="text" placeholder="请输入" class="input" />
          </div>
          <!-- 项目类型查询 -->
          <div class="typeQuery">
            <p>项目类型：</p>
            <select class="select">
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
            </select>
            <img src="../assets/dropdown-arrow.svg" alt="下拉箭头" class="selectArrow" />
          </div>
          <!-- 查看按钮 -->
          <button class="searchButton">查看</button>
        </div>

        <!-- 项目操作区域 -->
        <div class="projectOperate">
          <div class="newProject" @click="handleCreateNewProject">
            <span>创建新项目</span>
          </div>
          <div class="exportProject">
            <span>导出</span>
          </div>
        </div>
      </div>

      <!-- 表格区域 -->
      <div class="table">
        <Table />
      </div>
    </div>
  </div>
</template>

<script>
import Table from './components/Table.vue'

/**
 * @component ProjectList
 * @description 项目清单组件，用于展示和管理项目列表
 * @props 无
 * @emits 无
 */
export default {
  name: 'ProjectList',
  components: {
    Table,
  },
  methods: {
    /**
     * 处理创建新项目按钮点击事件
     * 跳转到新建项目页面
     */
    handleCreateNewProject() {
      this.$router.push('/list/newProject')
    },
  },
}
</script>

<style scoped>
/* ========== 项目清单容器样式 ========== */
.projectList {
  padding: 1.25vw;
  background-color: #ffffff;
  min-height: 100vh;
  border-radius: 0.625vw;
}

/* ========== 项目清单标题样式 ========== */
.projectListHeader {
  top: 1.5vw;
  left: 1.5vw;
  height: 1.25vw;
  width: 5vw;
}

.projectListHeader h1 {
  color: #000000;
  font-size: 1.25vw;
  font-weight: bold;
  font-family: PingFang SC;
  line-height: 100%;
  margin: 0;
}

/* ========== 基础信息区域样式 ========== */
.baseInfo {
  height: 1.875vw;
  position: relative;
  display: flex;
  margin-top: 1.5vw;
  background: white;
  display: flex;
  align-items: center;
}

.baseInfoItem {
  position: absolute;
  left: 0;
  font-size: 1vw;
  font-weight: bold;
  color: #000000;
  font-family: PingFang SC;
}

.baseOperate {
  position: absolute;
  left: 6.5vw;
  display: flex;
  align-items: center;
}

.dataQuery {
  margin-right: 1vw;
  display: flex;
  align-items: center;
}

.typeQuery {
  margin-right: 1vw;
  display: flex;
  align-items: center;
  position: relative;
}

.dataQuery p,
.typeQuery p {
  color: #000000;
  font-size: 0.875vw;
  font-weight: bold;
  font-family: PingFang SC;
}

/* ========== 输入框样式 ========== */
.input {
  box-sizing: border-box;
  padding-left: 0.625vw;
  height: 1.875vw;
  width: 8.75vw;
  border: 0.0625vw solid #d9d9d9;
  border-radius: 0.25vw;
  font-family: PingFang SC;
  color: #8e93a6;
  font-size: 0.875vw;
}

/* ========== 下拉选择框样式 ========== */
.select {
  box-sizing: border-box;
  height: 1.875vw;
  width: 8.75vw;
  border: 0.0625vw solid #d9d9d9;
  border-radius: 0.25vw;
  font-family: PingFang SC;
  color: #8e93a6;
  padding: 0.25vw 2vw 0.25vw 0.5vw;
  font-size: 0.875vw;
  appearance: none;
  -webkit-appearance: none;
  -moz-appearance: none;
}

.select::-ms-expand {
  display: none;
}

.selectArrow {
  position: absolute;
  right: 0.625vw;
  top: 50%;
  transform: translateY(-50%);
  width: 0.875vw;
  height: 0.875vw;
  pointer-events: none;
  opacity: 0.4;
  object-fit: contain;
}

/* ========== 项目操作区域样式 ========== */
.projectOperate {
  position: absolute;
  right: 1.5vw;
  display: flex;
  gap: 1vw;
}

/* ========== 搜索按钮样式 ========== */
.searchButton {
  height: 1.875vw;
  width: 3.25vw;
  border-radius: 0.25vw;
  font-family: PingFang SC;
  color: white;
  font-size: 0.875vw;
  background-color: #2563eb;
  border: none;
  cursor: pointer;
  margin-left: 1vw;
  padding: 0.25vw 0.5vw;
  box-sizing: border-box;
  transition: all 0.2s ease;
}

.searchButton:hover {
  background-color: #1d4ed8;
  transform: translateY(-0.0625vw);
}

.searchButton:active {
  background-color: #1e40af;
  transform: translateY(0);
}

.newProject,
.exportProject {
  font-family: PingFang SC;
  font-size: 0.875vw;
  color: #000000;
  font-weight: 400;
  line-height: 100%;
  font-weight: bold;
  padding: 0;
  cursor: pointer;
  white-space: nowrap;
}

/* ========== 表格区域样式 ========== */
.table {
  background: white;
  border-radius: 0 0 0.5vw 0.5vw;
}
</style>
