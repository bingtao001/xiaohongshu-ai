# 贡献指南

感谢你对小红书 AI 标题生成器项目的关注！任何形式的贡献都非常受欢迎 ❤️

---

## 📋 目录

- [开始之前](#开始之前)
- [如何贡献](#如何贡献)
- [开发指南](#开发指南)
- [提交规范](#提交规范)
- [代码规范](#代码规范)
- [社区准则](#社区准则)

---

## 🚀 开始之前

### 前置条件

- Node.js >= 18.x
- npm 或 bun
- 了解 Next.js 和 TypeScript 基础
- 了解 AI SDK 的基本使用

### 环境准备

1. Fork 本项目到你的 GitHub 账号
2. 克隆到本地：`git clone https://github.com/你的用户名/xiaohongshu-ai.git`
3. 安装依赖：`npm install` 或 `bun install`
4. 创建开发分支：`git checkout -b feature/你的功能名称`

---

## 💡 如何贡献

### 报告 Bug 🐛

如果你发现了 Bug，请：

1. 先在 [Issues](https://github.com/你的用户名/xiaohongshu-ai/issues) 中搜索，确认没有重复报告
2. 创建一个新的 Issue，包含以下内容：
   - 清晰的标题和描述
   - 复现步骤
   - 预期行为和实际行为
   - 截图（如果适用）
   - 你的环境信息（浏览器、操作系统等）

### 请求新功能 ✨

如果你有好的想法，请：

1. 先在 Issues 中搜索，确认没有类似的建议
2. 创建一个 Feature Request Issue，包含：
   - 功能描述
   - 为什么这个功能有用
   - 大致的实现思路（可选）

### 提交代码 👨‍💻

1. 选择一个感兴趣的 Issue，或自己发现的问题
2. 按照 [开发指南](#开发指南) 进行开发
3. 提交 Pull Request

---

## 🛠️ 开发指南

### 本地开发

```bash
# 1. 安装依赖
npm install
# 或
bun install

# 2. 配置环境变量
cp .env.example .env.local
# 编辑 .env.local，填入你的 OpenAI API Key（可选，不填也可以用演示模式）

# 3. 启动开发服务器
npm run dev
# 或
bun dev

# 4. 访问 http://localhost:3000
```

### 代码检查

```bash
# 运行 ESLint
npm run lint

# 构建检查
npm run build

# 类型检查
npx tsc --noEmit
```

---

## 📝 提交规范

我们使用 [Conventional Commits](https://www.conventionalcommits.org/) 规范：

### 提交格式

```
<type>: <description>

<可选的详细描述>
```

### Type 类型

| 类型 | 说明 |
|------|------|
| `feat` | 新功能 |
| `fix` | Bug 修复 |
| `docs` | 文档更新 |
| `style` | 代码格式（不影响代码运行的变动） |
| `refactor` | 重构（既不是新增功能，也不是修改 Bug 的代码变动） |
| `perf` | 性能优化 |
| `test` | 测试相关 |
| `chore` | 构建过程或辅助工具的变动 |

### 示例

```
feat: 添加新的内容风格 - 职场鸡汤

- 添加职场鸡汤风格选项
- 更新对应的 Prompt 模板
- 添加示例数据
```

---

## 💻 代码规范

### 基本原则

1. **可读性第一** - 代码是写给人看的，顺便给机器执行
2. **保持简洁** - 避免过度设计，YAGNI 原则
3. **类型安全** - 优先使用 TypeScript，避免 `any`
4. **不可变优先** - 尽量使用不可变数据结构

### 命名规范

```typescript
// 组件、类型、接口 - PascalCase
interface GenerateRequest {}
function GeneratorForm() {}

// 变量、函数、Hook - camelCase
const generateTitles = () => {}
const useUsageCounter = () => {}

// 常量 - UPPER_SNAKE_CASE
const MAX_FREE_USAGE = 5;
```

### 文件组织

- 每个组件一个文件
- 相关文件放在同一目录
- 保持文件大小适中（建议 < 500 行）

---

## 🤝 社区准则

### 行为准则

- 友好、尊重地对待所有贡献者
- 接受不同的意见和观点
- 专注于对社区最有利的事情
- 有同理心的沟通

### 审核流程

1. 所有 PR 都需要至少一名维护者审核
2. 审核会关注：代码质量、功能合理性、是否符合规范
3. 审核通过后会被合并到 main 分支

---

## 📚 资源

- [Next.js 文档](https://nextjs.org/docs)
- [Vercel AI SDK 文档](https://sdk.vercel.ai/docs)
- [Tailwind CSS 文档](https://tailwindcss.com/docs)
- [TypeScript 文档](https://www.typescriptlang.org/docs/)

---

## ❓ 需要帮助？

如果你有任何问题：
1. 查看现有 Issues 是否有类似问题
2. 创建新的 Issue 提问
3. 或者直接给维护者发消息

---

💖 再次感谢你的贡献！每一个 PR 都让这个项目变得更好。
