# ✨ Xiaohongshu AI Title Generator

<p align="center">
  <strong>🚀 AI-powered Xiaohongshu (Little Red Book) style title generator</strong><br>
  Help content creators quickly get viral title ideas!
</p>

<p align="center">
  <a href="#-live-demo">Live Demo</a> •
  <a href="#-features">Features</a> •
  <a href="#-quick-start">Quick Start</a> •
  <a href="#-tech-stack">Tech Stack</a> •
  <a href="#-one-click-deploy">One-Click Deploy</a>
</p>

<p align="center">
  <a href="https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fbingtao001%2Fxiaohongshu-ai&env=OPENAI_API_KEY&envDescription=Get%20your%20OpenAI%20API%20Key%20from%3A%20https%3A%2F%2Fplatform.openai.com%2Fapi-keys&project-name=xiaohongshu-ai&repository-name=xiaohongshu-ai">
    <img src="https://vercel.com/button" alt="Deploy with Vercel" height="36">
  </a>
</p>

---

## 🌐 Live Demo

**Visit**: [👉 Click to try Demo](https://xiaohongshu-ai.vercel.app)

> 💡 **Note**: The online demo runs in demo mode (using preset sample data). For real AI generation, please configure your own OpenAI API Key and run locally or deploy.

---

## ⭐ Features

### 🎯 Intelligent Title Generation
- **Multiple Styles**: 5 content styles (Recommendation, Tips, Emotional, Vlog, Review)
- **12 Categories**: Beauty, Fashion, Food, Travel, Home, Parenting, Reading, Fitness, Tech, Career, Emotional, Other
- **Custom Input**: Support additional information for more precise results
- **Scoring System**: AI automatically scores each title with formula explanations

### 💡 Writing Assistance
- **Title Explanation**: Each title comes with detailed explanations
- **Viral Formulas**: Break down title structures to learn successful copywriting patterns
- **Writing Tips**: Auto-generated relevant writing suggestions

### 📊 Usage Management
- **Free Quota**: 5 free generations per user
- **Local Storage**: Usage tracking via localStorage, no registration required
- **Premium Option**: Upgrade to Premium for unlimited usage

### 🔗 Easy Sharing
- **One-Click Copy**: Copy individual or all titles
- **Share Function**: Auto-generated share text for social platforms

---

## 🛠️ Tech Stack

| Technology | Version | Description |
|------------|---------|-------------|
| **Next.js** | 16.2.9 | React full-stack framework (App Router) |
| **React** | 19.2.4 | UI library |
| **TypeScript** | 5.x | Type system |
| **Tailwind CSS** | 4.x | Styling framework |
| **Vercel AI SDK** | 6.0.202 | AI application toolkit |
| **OpenAI SDK** | 3.x | OpenAI API client |
| **Lucide React** | 1.18.0 | Icon library |

---

## 🚀 Quick Start

### Prerequisites

- Node.js >= 18.x
- npm or bun

### Installation

1. **Clone the project**
```bash
git clone https://github.com/bingtao001/xiaohongshu-ai.git
cd xiaohongshu-ai
```

2. **Install dependencies**
```bash
npm install
# or
bun install
```

3. **Configure environment variables**

Create `.env.local` file:
```env
# OpenAI API Key (required)
OPENAI_API_KEY=sk-your-api-key-here

# Stripe payment URL (optional, for premium upgrade)
NEXT_PUBLIC_STRIPE_PAYMENT_URL=https://buy.stripe.com/your-link
```

> 💡 **Tip**: Without `OPENAI_API_KEY`, the project automatically enters demo mode with preset sample data for development and testing.

4. **Start development server**
```bash
npm run dev
# or
bun dev
```

5. **Access the application**

Open: http://localhost:3000

---

## 🏗️ Project Structure

```
xiaohongshu-ai/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Main page
│   │   └── api/generate/
│   │       └── route.ts        # AI generation API
│   ├── components/
│   │   ├── GeneratorForm.tsx   # Form component
│   │   ├── ResultDisplay.tsx   # Result display
│   │   ├── ShareButton.tsx     # Share button
│   │   ├── UsageCounter.tsx    # Usage counter
│   │   └── PricingSection.tsx  # Pricing section
│   ├── lib/
│   │   ├── ai.ts               # AI core logic
│   │   ├── prompts.ts          # Prompt templates
│   │   ├── usage.ts            # Usage management
│   │   └── utils.ts            # Utilities
│   └── types/
│       └── index.ts            # Type definitions
├── .env.example                # Environment template
├── next.config.ts              # Next.js config
└── tsconfig.json               # TypeScript config
```

---

## 🚀 One-Click Deploy

### Vercel (Recommended)

Click the button below to deploy to Vercel in one click:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fbingtao001%2Fxiaohongshu-ai&env=OPENAI_API_KEY&envDescription=Get%20your%20OpenAI%20API%20Key%20from%3A%20https%3A%2F%2Fplatform.openai.com%2Fapi-keys&project-name=xiaohongshu-ai&repository-name=xiaohongshu-ai)

### Other Platforms

Built on standard Next.js, supports all Next.js platforms:
- Netlify
- Cloudflare Pages
- Docker
- VPS

---

## 📈 Why This Project?

### For Developers
- 🎯 **Best Practice Reference**: Learn how to build a complete AI SaaS MVP
- 🧩 **Reusable Architecture**: Usage management, API routes, Prompt templates
- 💡 **Commercialization Template**: Complete free → paid conversion flow

### For Indie Hackers
- 🔧 **Micro-SaaS Template**: Quickly adapt to other vertical AI tools
- 📱 **Mobile-First**: Perfect mobile optimization
- 💳 **Payment Ready**: Built-in Stripe payment integration

---

## 🤝 Contributing

Issues and Pull Requests are welcome!

### Contribution Guide
1. Fork the project
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

---

## 📄 License

MIT License - see [LICENSE](LICENSE) file

---

## 💬 Community

- 📧 **Issues**: [GitHub Issues](https://github.com/bingtao001/xiaohongshu-ai/issues)
- 💡 **Feature Requests**: Welcome to submit Issues
- 🌟 **Support**: Give a Star if you find this useful ⭐

---

## 🙏 Acknowledgments

- [Vercel AI SDK](https://sdk.vercel.ai/) - AI application toolkit
- [Next.js](https://nextjs.org/) - React full-stack framework
- [Tailwind CSS](https://tailwindcss.com/) - Styling framework
- [Lucide Icons](https://lucide.dev/) - Icon library

---

## 📊 Star History

[![Star History Chart](https://api.star-history.com/svg?repos=bingtao001/xiaohongshu-ai&type=Date)](https://star-history.com/#bingtao001/xiaohongshu-ai&Date)
