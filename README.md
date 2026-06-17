# AI旅行规划助手 - 移动端H5

基于Vue 3 + Vite构建的AI智能旅行规划助手移动端H5应用，帮助用户快速生成个性化旅行方案。

## 📖 项目介绍

AI旅行规划助手是一款智能旅行规划应用，通过AI能力为用户提供个性化的旅行路线规划、景点推荐、行程安排等服务。项目采用移动端优先设计，适配各种手机屏幕尺寸，提供流畅的用户体验。

## 🛠️ 技术栈

- **框架**: Vue 3 + `<script setup>` 语法糖
- **构建工具**: Vite
- **路由**: Vue Router
- **状态管理**: Pinia
- **样式**: CSS 原生变量 + Flex/Grid 布局
- **HTTP请求**: Axios

## ✨ 功能特性

- 🤖 AI智能生成旅行规划方案
- 📍 景点推荐与信息展示
- 🗓️ 自定义行程安排
- 📱 移动端响应式设计
- 🔍 目的地搜索
- 💾 旅行方案保存
- 🎨 现代化UI交互

## 🚀 安装运行

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

### 预览生产构建

```bash
npm run preview
```

## 💻 推荐IDE配置

- [VS Code](https://code.visualstudio.com/) + [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (禁用Vetur) + [TypeScript Vue Plugin (Volar)](https://marketplace.visualstudio.com/items?itemName=Vue.vscode-typescript-vue-plugin)

## 📄 项目结构

```
travel-h5/
├── public/          # 静态资源
├── src/             # 项目源码
│   ├── assets/      # 资源文件
│   ├── components/  # 公共组件
│   ├── views/       # 页面组件
│   ├── router/      # 路由配置
│   ├── store/       # 状态管理
│   ├── utils/       # 工具函数
│   ├── App.vue      # 根组件
│   └── main.js      # 入口文件
├── index.html       # HTML模板
├── package.json     # 依赖配置
├── vite.config.js   # Vite配置
└── README.md        # 项目说明
```

## 📝 开发说明

本项目使用Vue 3的组合式API风格开发，推荐使用VS Code + Volar插件获得最佳开发体验。