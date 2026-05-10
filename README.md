# 项目导览

这是一个基于 Next.js App Router 的前端项目，当前以「单页状态机」方式在 `app/page.tsx` 中切换页面组件（不是通过 URL 路由切换）。

## 技术栈

- 框架：Next.js（App Router）
- 语言：TypeScript + React
- 样式：Tailwind CSS（`app/globals.css`）
- UI：shadcn/ui + Radix（`components/ui/*`）
- 表单/校验：react-hook-form + zod（依赖已安装）

## 目录地图

- `app/`
  - `layout.tsx`：全局壳层（metadata、字体、全局 Provider 等）
  - `page.tsx`：当前的“页面调度器”，维护 `currentPage` 并渲染 `components/pages/*`
  - `globals.css`：全局样式与主题变量
- `components/`
  - `pages/`：业务页面组件（Home/Redeem/Login/...）
  - `ui/`：通用 UI 组件（shadcn/Radix 封装）
  - `tablet-layout.tsx`：统一布局/画布（如有）
  - `modals.tsx`：弹窗集合（如有）
  - `theme-provider.tsx`：主题 Provider（如有）
- `lib/`
  - `demo-state.ts`：业务类型与演示数据（学生、课程、题目等）
  - `utils.ts`：如 `cn()` 等工具函数
- `hooks/`：自定义 hooks（如 `use-toast`、`use-mobile`）
- `public/`：静态资源
- `styles/`：额外样式（如果使用）

## 页面流转（当前实现）

`app/page.tsx` 中的状态切换大致如下：

- `home` → `redeem` → `login` → `select-student` → `new-student`/选择已有
- 选择学生/新建学生 → `test-intro` → `test` → `test-result`
- `test-result` → `course-map` → `progress`
- `home` ↔ `profile`（并可从 `profile` 跳到 `course-map` / `redeem`）

这意味着：

- 页面间共享状态（`selectedStudent`、`testScore`）集中在 `app/page.tsx`
- 每个页面组件主要通过 props 接收回调，触发 `navigateTo()`

## 开发与构建

使用 pnpm：

- 安装：`pnpm i`
- 本地开发：`pnpm dev`
- 构建：`pnpm build`
- 生产启动：`pnpm start`
- 代码检查：`pnpm lint`

## 关键约定与建议

- 目前页面切换不依赖 URL：适合快速原型，但不利于分享链接/浏览器前进后退/SEO。
- 若后续要走“真实路由”，建议逐步把 `components/pages/*` 迁移为 `app/<route>/page.tsx`，并用 `next/navigation` 管理跳转。
- 演示数据集中在 `lib/demo-state.ts`：如果接入真实后端，建议抽出 `lib/api/*` 或 `services/*`，把请求与类型放在一起维护。

## 推荐首读文件

- `package.json`：脚本与依赖边界
- `app/page.tsx`：当前核心页面流转与共享状态
- `lib/demo-state.ts`：业务数据模型与演示数据
- `components/pages/home-page.tsx`：主页面结构与交互风格
- `components/ui/*`：通用组件能力边界（后续扩展 UI 时最常用）

## Luna Harness 对外分享入口

当前已提供统一入口和短链接（由 `vercel.json` 重定向）：

- 入口：`/harness`
- 架构页：`/harness/arch`
- Demo 页：`/harness/demo`

静态入口页面文件：`public/index-harness.html`  
对外分享与容灾说明：`docs/对外分享与容灾方案.md`

