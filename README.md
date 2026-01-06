# less-ui

极简主义后台管理模板 - Less is More

## 设计理念

* **极简主义**：最少样式、最少动画、最少交互
* **原生实现**：不使用任何 UI 框架，纯 React + CSS
* **KISS 原则**：保持简单直接，易于理解和维护

## 技术栈

* React 18 + TypeScript
* Vite（构建工具）
* react-router-dom（路由）
* 原生 CSS（不使用 CSS-in-JS 或预处理器）

## 项目结构

```
src/
├── components/       # 可复用组件
├── layouts/         # 布局组件
│   ├── Layout.tsx   # 主布局
│   ├── Sidebar.tsx  # 侧边栏
│   └── Header.tsx   # 顶部栏
├── pages/           # 页面组件
│   ├── Dashboard.tsx   # 仪表盘
│   ├── Users.tsx       # 用户管理
│   └── Settings.tsx    # 设置
├── router/          # 路由配置
│   └── index.tsx
├── styles/          # 样式文件
│   ├── variables.css   # CSS 变量
│   └── components.css  # 组件样式
├── App.tsx
└── main.tsx
```

## 开始使用

### 安装依赖

```bash
npm install
# 或
pnpm install
# 或
yarn install
```

### 启动开发服务器

```bash
npm run dev
# 或
pnpm dev
# 或
yarn dev
```

### 构建生产版本

```bash
npm run build
# 或
pnpm build
# 或
yarn build
```

## 功能特性

* 响应式侧边栏导航
* 极简的页面布局
* 基础组件样式（按钮、表格、表单、卡片等）
* 示例页面展示

## 样式系统

项目使用 CSS 变量定义了一套极简的设计系统：

* 颜色变量：主色、背景色、边框色等
* 间距变量：xs, sm, md, lg, xl, xxl
* 字体大小变量：xs, sm, md, lg, xl, xxl
* 圆角、阴影等效果变量

## 自定义样式

修改 `src/styles/variables.css` 中的 CSS 变量来自定义主题颜色和样式。

## License

MIT
