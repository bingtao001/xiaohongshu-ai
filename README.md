# ✨ 小红书 AI 标题生成器

<p align="center">
  <strong>🚀 基于 AI 的小红书风格标题生成工具</strong><br>
  帮助内容创作者快速获取爆款标题灵感！
</p>

<p align="center">
  <a href="#-在线演示">在线演示</a> •
  <a href="#-功能特性">功能特性</a> •
  <a href="#-快速开始">快速开始</a> •
  <a href="#-技术栈">技术栈</a> •
  <a href="#-一键部署">一键部署</a>
</p>

<p align="center">
  <a href="https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fbingtao001%2Fxiaohongshu-ai&env=OPENAI_API_KEY&envDescription=OpenAI%20API%20Key%20%E8%8E%B7%E5%8F%96%E5%9C%B0%E5%9D%80%3A%20https%3A%2F%2Fplatform.openai.com%2Fapi-keys&project-name=xiaohongshu-ai&repository-name=xiaohongshu-ai">
    <img src="https://vercel.com/button" alt="Deploy with Vercel" height="36">
  </a>
</p>

---

## 🌐 在线演示

**访问地址**: [👉 点击此处体验 Demo](https://xiaohongshu-ai.vercel.app)

> 💡 **提示**：在线演示运行在演示模式下（使用预设示例数据），如需真实 AI 生成，请配置自己的 OpenAI API Key 后本地运行或部署。

---

## ⭐ 功能特性

---

## ✨ 主要功能

### 🎯 智能标题生成
- **多风格选择**：支持 5 种笔记风格（种草、干货、情感、Vlog、测评）
- **12 个赛道分类**：覆盖美妆护肤、穿搭、美食探店、旅行、家居、母婴、读书、健身、数码、职场等主流领域
- **自定义补充**：支持添加额外信息，让生成结果更精准
- **评分系统**：AI 自动为每个标题打分，标注使用公式

### 💡 写作辅助
- **标题解释**：每个标题附带详细说明，告诉你为什么这样写
- **爆款公式**：拆解标题结构，学习爆款文案套路
- **写作技巧**：自动生成相关写作建议和技巧

### 📊 用量管理
- **免费额度**：每位用户享有 5 次免费生成机会
- **本地存储**：使用 localStorage 记录使用情况，无需注册登录
- **高级版选项**：支持升级到高级版解锁无限使用

### 🔗 便捷分享
- **一键复制**：单个复制或批量复制所有标题
- **分享功能**：自动生成分享文案，支持社交平台分享

---

## 🛠️ 技术栈

| 技术 | 版本 | 说明 |
|------|------|------|
| **Next.js** | 16.2.9 | React 全栈框架 (App Router) |
| **React** | 19.2.4 | UI 库 |
| **TypeScript** | 5.x | 类型系统 |
| **Tailwind CSS** | 4.x | 样式框架 |
| **Vercel AI SDK** | 6.0.202 | AI 应用开发工具包 |
| **OpenAI SDK** | 3.x | OpenAI API 客户端 |
| **Lucide React** | 1.18.0 | 图标库 |

---

## 🚀 快速开始

### 环境要求

- Node.js >= 18.x
- npm 或 bun

### 安装步骤

1. **克隆项目**
```bash
git clone <repository-url>
cd xiaohongshu-ai
```

2. **安装依赖**
```bash
npm install
# 或使用 bun
bun install
```

3. **配置环境变量**

在项目根目录创建 `.env.local` 文件：
```env
# OpenAI API Key (必需)
OPENAI_API_KEY=sk-your-api-key-here

# Stripe 支付链接 (可选，用于高级版升级)
NEXT_PUBLIC_STRIPE_PAYMENT_URL=https://buy.stripe.com/your-link
```

> 💡 **提示**：如果没有配置 `OPENAI_API_KEY`，项目会自动进入演示模式，使用预设的示例数据，方便开发和测试。

4. **启动开发服务器**
```bash
npm run dev
# 或
bun dev
```

5. **访问应用**

打开浏览器访问：http://localhost:3000

---

## 📖 使用方法

### 基础使用流程

1. **选择风格** - 在"笔记风格"中选择一种写作风格（种草/干货/情感/Vlog/测评）

2. **选择赛道** - 在"目标赛道"中选择你的内容领域

3. **输入主题** - 在"笔记主题"中填写你想写的内容主题

4. **补充信息（可选）** - 添加更多细节描述，帮助 AI 生成更精准的标题

5. **点击生成** - 点击"✨ 生成爆款标题"按钮

6. **查看结果** - 浏览生成的标题，点击复制按钮复制到剪贴板

### 免费额度说明

- 每位用户可免费生成 **5 次**
- 额度用完后可升级高级版获得无限使用
- 用量数据存储在浏览器本地，清除浏览器数据会重置

### 演示模式

如果没有配置 OpenAI API Key，系统会自动使用演示模式，生成固定的示例标题，方便体验 UI 交互。

---

## 🏗️ 项目结构

```
xiaohongshu-ai/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # 根布局组件
│   │   ├── page.tsx            # 主页面
│   │   └── api/generate/
│   │       └── route.ts        # AI 生成 API 路由
│   ├── components/
│   │   ├── GeneratorForm.tsx   # 生成表单组件
│   │   ├── ResultDisplay.tsx   # 结果展示组件
│   │   ├── ShareButton.tsx     # 分享按钮组件
│   │   ├── UsageCounter.tsx    # 用量统计组件
│   │   └── PricingSection.tsx  # 定价模块组件
│   ├── lib/
│   │   ├── ai.ts               # AI 核心逻辑
│   │   ├── prompts.ts          # Prompt 模板
│   │   ├── usage.ts            # 用量管理
│   │   └── utils.ts            # 工具函数
│   └── types/
│       └── index.ts            # 类型定义
├── .env.local                  # 环境变量
├── next.config.ts              # Next.js 配置
├── tailwind.config.ts          # Tailwind 配置
└── tsconfig.json               # TypeScript 配置
```

---

## 🔧 开发说明

### 构建生产版本

```bash
npm run build
npm start
```

### 代码检查

```bash
npm run lint
```

### 核心模块说明

- **`src/lib/ai.ts`**：AI 生成核心逻辑，包含 OpenAI 客户端创建、请求验证、标题生成函数
- **`src/lib/prompts.ts`**：Prompt 模板，定义 AI 的角色设定、输出格式和写作要求
- **`src/lib/usage.ts`**：用量管理，封装 localStorage 读写操作，处理免费额度逻辑
- **`src/app/api/generate/route.ts`**：服务端 API 路由，处理 POST 请求，调用 AI 生成

---

## 🎨 支持的内容风格

| 风格 | 特点 | 适用场景 |
|------|------|----------|
| **种草** | 亲身体验、产品推荐、优缺点分析 | 好物分享、产品测评 |
| **干货** | 知识科普、经验总结、实用技巧 | 教程分享、经验输出 |
| **情感** | 情感共鸣、故事叙述、价值观传递 | 生活感悟、情感内容 |
| **Vlog** | 生活记录、流程描述、真实感受 | 日常记录、生活分享 |
| **测评** | 客观分析、对比评测、参数解读 | 产品评测、对比分析 |

---

## 📈 部署

### Vercel 部署（推荐）

1. Fork 本项目
2. 在 Vercel 控制台导入项目
3. 配置环境变量 `OPENAI_API_KEY`
4. 点击部署

### 其他平台

支持任何支持 Next.js 的部署平台：
- Netlify
- Cloudflare Pages
- Docker
- VPS

---

## 📝 项目文档

- [项目架构分析报告](./PROJECT-ANALYSIS.md) - 详细的代码结构和架构分析

---

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

---

---

## 🖼️ 项目截图

| 主页面 | 生成结果 |
|:-------------------------:|:-------------------------:|
| ![主页面](docs/screenshots/home.png) | ![生成结果](docs/screenshots/result.png) |

| 移动端适配 | 定价模块 |
|:-------------------------:|:-------------------------:|
| ![移动端](docs/screenshots/mobile.png) | ![定价](docs/screenshots/pricing.png) |

> 💡 截图待补充，你可以运行项目后自行截取替换

---

## 🚀 一键部署

### Vercel（推荐）

点击下方按钮，一键部署到 Vercel：

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fbingtao001%2Fxiaohongshu-ai&env=OPENAI_API_KEY&envDescription=OpenAI%20API%20Key%20%E8%8E%B7%E5%8F%96%E5%9C%B0%E5%9D%80%3A%20https%3A%2F%2Fplatform.openai.com%2Fapi-keys&project-name=xiaohongshu-ai&repository-name=xiaohongshu-ai)

### 其他平台

项目基于标准 Next.js 构建，支持所有支持 Next.js 的部署平台：
- Netlify
- Cloudflare Pages
- Docker
- VPS

---

## 📈 项目意义

### 对于开发者
- 🎯 **最佳实践参考**：学习如何构建完整的 AI SaaS MVP
- 🧩 **可复用架构**：用量管理、API 路由、Prompt 模板可复用到其他 AI 项目
- 💡 **商业化模板**：包含完整的免费额度 → 付费转化流程

### 对于内容创作者
- ✍️ **灵感来源**：快速获取爆款标题灵感
- 📊 **写作技巧**：学习 AI 拆解的标题写作公式
- 💰 **零成本启动**：5 次免费额度，无需注册登录

### 对于独立开发者
- 🔧 **微 SaaS 模板**：可快速改造成其他垂直领域 AI 工具
- 📱 **移动端优先**：完美适配手机端用户
- 💳 **支付集成**：内置 Stripe 支付链接配置

---

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

### 贡献指南
1. Fork 本项目
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

### 想要贡献但不知道从哪开始？
查看我们的 [Issues](https://github.com/bingtao001/xiaohongshu-ai/issues) 列表，或者：
- 翻译文档
- 改进 UI/UX
- 添加新的内容风格
- 优化 Prompt 模板
- 编写测试用例

---

## 📝 开源协议

MIT License - 详见 [LICENSE](LICENSE) 文件

---

## 💬 社区交流

- 📧 **问题反馈**：[GitHub Issues](https://github.com/bingtao001/xiaohongshu-ai/issues)
- 💡 **功能建议**：欢迎提交 Issue 讨论
- 🌟 **支持项目**：如果觉得有用，欢迎给个 Star ⭐

---

## 🙏 致谢

- [Vercel AI SDK](https://sdk.vercel.ai/) - AI 应用开发工具包
- [Next.js](https://nextjs.org/) - React 全栈框架
- [Tailwind CSS](https://tailwindcss.com/) - 样式框架
- [Lucide Icons](https://lucide.dev/) - 图标库

---

## 📊 Star History

[![Star History Chart](https://api.star-history.com/svg?repos=bingtao001/xiaohongshu-ai&type=Date)](https://star-history.com/#bingtao001/xiaohongshu-ai&Date)
