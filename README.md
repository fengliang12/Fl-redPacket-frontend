# 红包应用 - RedPacket App

基于 React + TypeScript + Tailwind CSS + Material-UI 构建的现代化红包应用前端。

## 🚀 技术栈

- **React 18** - 现代化的前端框架
- **TypeScript** - 类型安全的JavaScript
- **Vite** - 快速的构建工具
- **Tailwind CSS** - 实用优先的CSS框架
- **Material-UI (MUI)** - React组件库
- **ESLint** - 代码质量检查

## 📦 安装依赖

```bash
npm install
```

## 🛠️ 开发

启动开发服务器：

```bash
npm run dev
```

应用将在 http://localhost:3000 启动

## 🏗️ 构建

构建生产版本：

```bash
npm run build
```

## 🧹 代码检查

运行ESLint检查：

```bash
npm run lint
```

## 📁 项目结构

```
src/
├── App.tsx          # 主应用组件
├── main.tsx         # 应用入口文件
├── index.css        # 全局样式文件
└── vite-env.d.ts    # Vite类型声明
```

## 🎨 设计系统

- **主色调**: 蓝色系 (#3b82f6)
- **辅助色**: 粉色系 (#ec4899)
- **字体**: Inter
- **圆角**: 12px
- **阴影**: Tailwind CSS阴影系统

## 🔧 配置文件

- `vite.config.ts` - Vite配置
- `tsconfig.json` - TypeScript配置
- `tailwind.config.js` - Tailwind CSS配置
- `postcss.config.js` - PostCSS配置
- `.eslintrc.cjs` - ESLint配置

## 📝 开发说明

1. 使用TypeScript进行类型安全的开发
2. 遵循ESLint规则保证代码质量
3. 使用Tailwind CSS进行样式开发
4. 使用Material-UI组件提升开发效率
5. 响应式设计，支持移动端和桌面端

## 🚀 部署

构建完成后，`dist` 目录包含所有静态文件，可以部署到任何静态文件服务器。