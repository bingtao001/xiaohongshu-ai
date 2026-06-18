import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: '小红书爆款标题生成器 | AI 一键生成高点击率标题',
  description:
    '基于小红书百万爆款笔记分析，AI 智能生成高点击率标题。输入主题，10秒获得5个爆款标题，提升笔记流量3-10倍。',
  keywords: ['小红书', '标题生成', 'AI写作', '爆款标题', '小红书运营', '自媒体工具'],
  openGraph: {
    title: '小红书爆款标题生成器 | AI 一键生成高点击率标题',
    description: '输入主题，10秒获得5个爆款标题，提升笔记流量3-10倍',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="zh-CN" className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      <body className="min-h-screen font-sans">{children}</body>
    </html>
  )
}