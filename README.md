## 🛠️ 技术栈

### 核心技术

- **Vue 3.5.18** - 渐进式 JavaScript 框架
- **TypeScript 5.8.0** - 类型安全的 JavaScript 超集
- **Vite 6.0.1** - 下一代前端构建工具
- **Vue Router 4.5.1** - 官方路由管理器
- **Pinia 3.0.3** - Vue 状态管理库

### UI 组件库

- **Element Plus 2.11.1** - 企业级 Vue 3 组件库

### 开发工具

- **ESLint** - 代码质量检查
- **Prettier** - 代码格式化
- **Vitest** - 单元测试框架
- **Cypress** - 端到端测试
- **PostCSS** - CSS 后处理器

### 构建优化

- **SVG Loader** - SVG 文件处理
- **Vue DevTools** - 开发调试工具
- **响应式设计** - 支持多设备适配

## 📁 项目结构

```
aigenerate/
├── 📁 src/                    # 源代码目录
│   ├── 📁 Base/              # 工作台基础组件
│   │   ├── 📁 components/    # 子组件
│   │   │   ├── analysis.vue  # 知识解析
│   │   │   └── gain.vue      # 资源获取
│   │   └── index.vue         # 工作台主页面
│   ├── 📁 Generate/          # 一键生成模块
│   │   └── index.vue         # 生成页面
│   ├── 📁 List/              # 项目清单模块
│   │   ├── 📁 components/    # 子组件
│   │   │   └── newProject.vue # 新建项目
│   │   └── index.vue         # 项目列表页面
│   ├── 📁 Config/            # 高级配置模块
│   │   └── index.vue         # 配置页面
│   ├── 📁 Setting/           # 用户设置模块
│   │   └── index.vue         # 设置页面
│   ├── 📁 views/             # 视图组件
│   │   └── fixnav.vue        # 固定导航组件
│   ├── 📁 stores/            # 状态管理
│   │   └── counter.ts        # 计数器状态
│   ├── 📁 router/            # 路由配置
│   │   └── index.ts          # 路由定义
│   ├── 📁 types/             # 类型定义
│   ├── 📁 utils/             # 工具函数
│   │   └── auth.ts           # 认证工具
│   ├── 📁 assets/            # 静态资源
│   ├── App.vue               # 根组件
│   └── main.ts               # 应用入口
├── 📁 cypress/               # 端到端测试
├── 📁 public/                # 公共资源
├── package.json              # 项目配置
├── vite.config.ts            # Vite 配置
├── tsconfig.json             # TypeScript 配置
└── README.md                 # 项目说明
```

## 🚀 快速开始

### 环境要求

- **Node.js**: ^20.19.0 或 >=22.12.0
- **包管理器**: npm 或 yarn

### 安装依赖

```bash
# 使用 npm
npm install

# 使用 yarn
yarn install
```

### 开发模式

```bash
# 启动开发服务器
npm run dev

# 或使用 yarn
yarn dev
```

### 构建生产版本

```bash
# 构建项目
npm run build

# 预览构建结果
npm run preview
```

## 🧪 测试

### 单元测试

```bash
# 运行单元测试
npm run test:unit
```

### 端到端测试

```bash
# 安装 Cypress
npm run prepare

# 运行 E2E 测试
npm run test:e2e

# 开发模式 E2E 测试
npm run test:e2e:dev
```

## 🔧 代码质量

### 代码检查

```bash
# 运行 ESLint 检查
npm run lint:eslint

# 运行 Oxlint 检查
npm run lint:oxlint

# 运行所有检查
npm run lint
```

### 代码格式化

```bash
# 格式化代码
npm run format
```
