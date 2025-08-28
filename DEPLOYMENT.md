# 🚀 部署说明

## Vercel 部署指南

### 前置条件
1. GitHub 账户
2. Vercel 账户 (使用 GitHub 登录)
3. 项目代码已推送到 GitHub 仓库

### 部署步骤

#### 方法一：通过 Vercel 网站部署 (推荐)

1. **访问 Vercel**
   - 打开 [vercel.com](https://vercel.com)
   - 使用 GitHub 账户登录

2. **导入项目**
   - 点击 "New Project"
   - 选择你的 GitHub 仓库
   - 选择 `UIPrompt2` 项目

3. **配置设置**
   - Framework Preset: `Next.js`
   - Build Command: `npm run build` (或保持默认)
   - Output Directory: `.next` (或保持默认)
   - Install Command: `npm install` (或保持默认)

4. **环境变量 (可选)**
   ```
   NEXT_TELEMETRY_DISABLED=1
   ```

5. **部署**
   - 点击 "Deploy" 按钮
   - 等待构建完成

#### 方法二：通过 Vercel CLI 部署

1. **安装 Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **登录 Vercel**
   ```bash
   vercel login
   ```

3. **部署项目**
   ```bash
   cd UIPrompt2
   vercel
   ```

4. **配置项目**
   - 按照提示配置项目设置
   - 确认部署

### 自动部署配置

一旦完成初始部署，Vercel 会自动：
- 监听 GitHub 仓库变化
- 在每次 push 到 main 分支时自动部署
- 为 PR 创建预览环境

### 自定义域名 (可选)

1. 在 Vercel 项目设置中点击 "Domains"
2. 添加你的自定义域名
3. 按照 Vercel 的 DNS 配置指引设置

### 性能优化

项目已经包含以下优化配置：
- ✅ Next.js 15 性能优化
- ✅ 图片优化配置
- ✅ 安全 Headers
- ✅ 缓存策略
- ✅ SEO 优化
- ✅ Sitemap 和 Robots.txt

### 监控和分析

部署后可以在 Vercel 仪表板中监控：
- 部署状态
- 性能指标
- 访问日志
- 错误报告

### 环境变量管理

在 Vercel 项目设置中可以配置：
- 生产环境变量
- 预览环境变量
- 开发环境变量

### 故障排除

如果部署失败，检查：
1. **构建日志** - 查看具体错误信息
2. **依赖版本** - 确保 package.json 中的版本兼容
3. **文件大小** - 确保没有超过 Vercel 的限制
4. **环境变量** - 确保必要的环境变量已设置

### 项目特色

本项目包含以下页面：
- 🏠 **首页** - 展示产品特色和导航
- 📚 **Prompt 库** - 完整的搜索和筛选功能
- 👨‍💼 **产品经理专区** - 针对产品经理的 Prompt 集合
- 🎨 **UI设计师专区** - 针对设计师的 Prompt 集合
- 📄 **Prompt 详情** - 单个 Prompt 的详细展示

### 技术栈

- ⚡ Next.js 15 (App Router)
- ⚛️ React 19
- 🔷 TypeScript
- 🎨 Tailwind CSS 4
- 🧪 Jest + React Testing Library
- 📱 响应式设计
- 🔍 SEO 优化

### 支持

如有问题，请检查：
- [Next.js 文档](https://nextjs.org/docs)
- [Vercel 文档](https://vercel.com/docs)
- 项目的 GitHub Issues