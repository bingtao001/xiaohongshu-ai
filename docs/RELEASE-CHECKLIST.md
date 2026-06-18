# 🚀 开源发布检查清单

发布到 GitHub 之前，请确认以下所有项目都已完成。

---

## ✅ 发布前检查

### 🔒 安全检查
- [ ] 运行 `opensource-sanitizer` 扫描完成
- [ ] 确认没有硬编码的密钥或密码
- [ ] `.gitignore` 正确配置
- [ ] `.env.local` 没有被提交
- [ ] `.env.example` 已创建且使用占位符

### 📝 文档检查
- [ ] README.md 完整且准确
- [ ] README.en.md 已创建
- [ ] LICENSE 文件已创建（MIT）
- [ ] CONTRIBUTING.md 已创建
- [ ] CHANGELOG.md 已创建
- [ ] ROADMAP.md 已创建
- [ ] PROJECT-ANALYSIS.md 可访问
- [ ] 所有链接都能正常跳转

### 🖼️ 多媒体检查
- [ ] 项目截图已添加到 `docs/screenshots/`
- [ ] 主页面截图
- [ ] 生成结果截图
- [ ] 移动端截图
- [ ] 定价模块截图

### ⚙️ 配置检查
- [ ] 一键部署按钮已添加
- [ ] Vercel 部署链接正确
- [ ] `.github/ 目录配置完成
- [ ] ISSUE_TEMPLATE.md
- [ ] PULL_REQUEST_TEMPLATE.md
- [ ] FUNDING.yml

### 🔧 代码检查
- [ ] `npm run build` 构建成功
- [ ] `npm run lint` 没有错误
- [ ] 没有 `console.log` 调试代码
- [ ] 所有 `TODO` 注释已处理或创建 Issue

---

## 🚀 GitHub 发布步骤

### 1. 准备 GitHub 仓库
- [ ] 创建新的 GitHub 仓库（Public）
- [ ] 仓库名称：`xiaohongshu-ai`
- [ ] 仓库描述：`✨ 基于 AI 的小红书风格标题生成器 | Next.js 16 + Vercel AI SDK`
- [ ] 添加 Topics: `ai`, `nextjs`, `xiaohongshu`, `saas`, `content-ai`, `copywriting`, `typescript`

### 2. 推送代码
```bash
# 初始化 git（如果需要）
git init

# 添加远程仓库
git remote add origin https://github.com/bingtao001/xiaohongshu-ai.git

# 提交所有文件
git add .
git commit -m "chore: 初始化开源版本"

# 推送到 GitHub
git push -u origin main
```

### 3. GitHub 仓库设置
- [ ] 在 Settings 中添加 GitHub Pages（可选）
- [ ] 设置仓库首页显示语言为中文
- [ ] 添加 Social preview 图片（可选）
- [ ] 启用 Discussions（推荐）
- [ ] 设置 Pull Request 合并规则

### 4. 创建 GitHub Release
- [ ] Tag: `v0.1.0`
- [ ] Release title: `v0.1.0 - 初始开源版本
- [ ] Release 说明：
  ```markdown
  ## ✨ 初始开源版本发布！

  ### 功能特性

  - 🎯 AI 标题生成（5 种风格，12 个赛道）
  - 🏆 AI 评分和标题公式解释
  - 📝 写作技巧自动生成
  - 💾 免费额度管理（5 次免费）
  - 💳 高级版升级入口
  - 📱 完美移动端适配
  - 🚀 Vercel 一键部署

  🚀 在线 Demo: https://xiaohongshu-ai.vercel.app

  📖 使用方法请查看 README.md
  ```

### 5. 发布后检查
- [ ] 确认所有文件都已提交
- [ ] 确认 README 显示正常
- [ ] 测试一键部署按钮
- [ ] 检查所有链接

---

## 📣 推广发布清单

### 发布渠道

#### 技术社区
- [ ] V2EX - 分享帖
- [ ] 掘金 - 技术文章
- [ ] 知乎 - 回答相关问题
- [ ] GitHub Trending 冲榜

#### 独立开发者社区
- [ ] Product Hunt 发布
- [ ] Indie Hackers 分享
- [ ] Hacker News（英文）

#### 内容社区
- [ ] 小红书 - 用 AI 标题生成器的使用教程
- [ ] 即刻 - 独立开发者分享
- [ ] 相关 Discord/Telegram 群

---

## 📊 发布后跟踪

### 第一周关注指标
- [ ] GitHub Stars 数量
- [ ] Issue 数量
- [ ] Fork 数量
- [ ] Demo 访问量
- [ ] 部署数量

### 收集反馈
- [ ] 收集用户使用反馈
- [ ] 记录功能建议
- [ ] 更新路线图

---

## 📌 备注

- 发布前记得替换所有 `bingtao001` 为真实的 GitHub 用户名
- 记得部署一个在线 Demo 并更新链接
- 准备好项目截图会显著提升吸引力
- 积极回复 Issue 可以建立良好的社区氛围

---

**最后更新**: 2026-06-18
