/** * @file Table.vue * @description 项目表格组件，提供项目数据的表格展示和分页功能 * @author LXW *
@created 2025-08-23 */

<template>
  <div class="table">
    <!-- 表格操作区域 -->
    <header>
      <div class="tableOperate">
        <div class="add">
          <div class="addButton" @click="goToNewProject">添加</div>
        </div>
        <div class="editAndSelect">
          <div class="editAndSelectButton">编辑/选型</div>
        </div>
        <div class="operate">
          <div class="operateButton">项目操作</div>
        </div>
      </div>
    </header>

    <!-- 表格主体 -->
    <main>
      <div class="tableContainer">
        <table>
          <thead>
            <tr>
              <th>创建时间</th>
              <th>创建人</th>
              <th>销售</th>
              <th>技术支持</th>
              <th>版本号</th>
              <th>合同号</th>
              <th>项目名</th>
              <th>项目编号</th>
              <th>行业</th>
              <th>客户名/订货商</th>
              <th>业务</th>
              <th>项目类型</th>
              <th>项目状态</th>
              <th>项目金额</th>
              <th>项目负责人</th>
            </tr>
          </thead>
          <tbody>
            <!-- 模拟数据行，实际项目中应该使用真实数据 -->
            <tr v-for="index in 20" :key="index">
              <td>2024-01-{{ String(index).padStart(2, '0') }}</td>
              <td>用户{{ index }}</td>
              <td>销售{{ index }}</td>
              <td>技术支持{{ index }}</td>
              <td>v1.{{ index }}.0</td>
              <td>CT{{ String(index).padStart(4, '0') }}</td>
              <td>项目{{ index }}</td>
              <td>PRJ{{ String(index).padStart(4, '0') }}</td>
              <td>行业{{ index }}</td>
              <td>客户{{ index }}</td>
              <td>业务{{ index }}</td>
              <td>类型{{ index }}</td>
              <td>进行中</td>
              <td>¥{{ 10000 + index * 1000 }}</td>
              <td>负责人{{ index }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </main>

    <!-- 分页区域 -->
    <footer class="footer">
      <div class="sum">
        <span>共 项数据</span>
      </div>
      <div class="folder">
        <select class="select">
          <option value="10">10 条/页</option>
          <option value="20" selected>20 条/页</option>
          <option value="50">50 条/页</option>
          <option value="100">100 条/页</option>
        </select>
        <img src="../../assets/dropdown-arrow.svg" alt="下拉箭头" class="downArrow" />
      </div>
      <div class="pagination">
        <button class="leftBtn">
          <img src="../../assets/leftRow.svg" alt="左箭头" class="leftArrow" />
        </button>
        <button class="pageBtn">1</button>
        <button class="pageBtn">2</button>
        <button class="pageBtn">3</button>
        <button class="pageBtn">4</button>
        <button class="pageBtn">5</button>
        <button class="ellipsis">...</button>
        <button class="pageBtn">11</button>
        <button class="rightBtn">
          <img src="../../assets/rightRow.svg" alt="右箭头" class="rightArrow" />
        </button>
      </div>
    </footer>
  </div>
</template>

<script>
/**
 * @component Table
 * @description 项目表格组件，用于展示项目列表数据和分页功能
 * @props 无
 * @emits 无
 */
export default {
  name: 'Table',
  methods: {
    /**
     * 跳转到新建项目页面
     * TODO: 实现跳转逻辑
     */
    goToNewProject() {
      // TODO: 实现跳转逻辑
      console.log('跳转到新建项目页面')
    },
  },
}
</script>

<style scoped>
/* ========== CSS变量定义 ========== */
:root {
  --color-text: #000000;
  --color-border: #d9d9d9;
  --color-bg: #ffffff;
  --color-hover: #f5f5f5;
  --color-secondary: #666666;
  --color-primary: #1890ff;
  --radius-sm: 0.1875vw;
  --radius-md: 0.25vw;
  --font-xs: 0.75vw;
  --font-sm: 0.875vw;
  --gap-xs: 0.5vw;
  --gap-sm: 1vw;
  --gap-md: 1.5vw;
}

/* ========== 表格容器样式 ========== */
.table {
  width: 100%;
  margin: 1.25vw 0;
}

/* ========== 表格操作区域样式 ========== */
.tableOperate {
  display: flex;
  align-items: center;
  gap: 1.5vw;
  margin-bottom: 1.5vw;
}

.addButton,
.editAndSelectButton,
.operateButton {
  font-size: 0.875vw;
  font-weight: bold;
  color: var(--color-text);
  cursor: pointer;
  margin-bottom: 1.5vw;
}

/* ========== 表格主体样式 ========== */
.tableContainer {
  width: 100%;
  max-height: 31.25vw;
  overflow: auto;
  border: 0.0625vw solid #d9d9d9;
}

/* 隐藏滚动条 */
.tableContainer::-webkit-scrollbar {
  display: none;
}

.tableContainer {
  -ms-overflow-style: none; /* IE and Edge */
  scrollbar-width: none; /* Firefox */
}

.tableContainer table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.875vw;
  line-height: 1.5;
}

.tableContainer thead {
  color: var(--color-text);
  border: 0.0625vw solid #d9d9d9;
}

.tableContainer thead tr {
  height: 0.75vw;
}

.tableContainer th {
  text-align: center;
  font-weight: 600;
  border: 0.0625vw solid #d9d9d9;
  white-space: nowrap;
  position: sticky;
  top: 0;
  z-index: 10;
  padding: 0.5vw 0.25vw;
  font-size: 0.75vw;
  background-color: var(--color-bg);
}

.tableContainer tbody tr {
  height: 2vw;
  border-bottom: 0.0625vw solid #d9d9d9;
}

.tableContainer tbody tr:hover td {
  background-color: var(--color-hover);
}

.tableContainer td {
  padding: 0.375vw 0.25vw;
  border: 0.0625vw solid #d9d9d9;
  vertical-align: middle;
  text-align: center;
  font-size: 0.75vw;
}

/* ========== 分页区域样式 ========== */
.footer {
  display: flex;
  align-items: center;
  padding: 2vw 0;
  position: relative;
  background-color: var(--color-bg);
}

.sum {
  position: absolute;
  left: 0;
  font-size: 0.875vw;
  color: var(--color-secondary);
}

.folder {
  position: absolute;
  right: 22vw;
  display: flex;
  align-items: center;
}

.folder select {
  padding: 0.25vw 0.5vw;
  color: var(--color-text);
  border: 0.0625vw solid #dcdcdc;
  border-radius: 0.1875vw;
  font-size: 0.875vw;
  background-color: var(--color-bg);
  cursor: pointer;
  appearance: none;
  -webkit-appearance: none;
  -moz-appearance: none;
  width: 7vw;
  height: 2vw;
}

.folder select::-ms-expand {
  display: none;
}

.downArrow {
  position: absolute;
  right: 0.625vw;
  top: 50%;
  transform: translateY(-50%);
  width: 0.347vw;
  height: 0.576vw;
  pointer-events: none;
  opacity: 0.4;
  object-fit: contain;
}

/* ========== 分页按钮样式 ========== */
.pagination {
  position: absolute;
  right: 0;
  display: flex;
  align-items: center;
  gap: 0.5vw;
}

.pageBtn {
  padding: 0;
  border: 1px solid #dcdcdc;
  background-color: var(--color-bg);
  color: var(--color-text);
  cursor: pointer;
  border-radius: 0.25vw;
  font-size: 0.875vw;
  width: 2vw;
  height: 2vw;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
}

.pageBtn:hover {
  border-color: var(--color-primary);
}

.pageBtn.active {
  background-color: var(--color-primary);
  color: white;
  border-color: var(--color-primary);
}

.ellipsis {
  padding: 0;
  border: 1px solid #dcdcdc;
  background-color: transparent;
  color: var(--color-text);
  cursor: pointer;
  font-size: 0.875vw;
  width: 2vw;
  height: 2vw;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  text-align: center;
  line-height: 1;
}

.leftBtn,
.rightBtn {
  color: var(--color-primary);
  border: none;
  background-color: transparent;
  cursor: pointer;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2vw;
  height: 2vw;
  border-radius: 0.25vw;
  transition: all 0.2s ease;
  box-sizing: border-box;
}

.leftBtn:hover,
.rightBtn:hover {
  background-color: var(--color-hover);
}

.leftBtn:active,
.rightBtn:active {
  background-color: #e6f7ff;
}

.pagination span {
  color: var(--color-text);
  display: flex;
  align-items: center;
}

.leftArrow,
.rightArrow {
  width: 0.347vw;
  height: 0.576vw;
  object-fit: contain;
  opacity: 0.8;
  transition: all 0.2s ease;
}

.leftBtn:hover .leftArrow,
.rightBtn:hover .rightArrow {
  opacity: 1;
  transform: scale(1.1);
}

.leftBtn:active .leftArrow,
.rightBtn:active .rightArrow {
  transform: scale(0.95);
}
</style>
