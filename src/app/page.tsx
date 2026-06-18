'use client'

import { useState, useCallback, useRef } from 'react'
import { GeneratorForm } from '@/components/GeneratorForm'
import { ResultDisplay } from '@/components/ResultDisplay'
import { PricingSection } from '@/components/PricingSection'
import { UsageCounter } from '@/components/UsageCounter'
import { ShareButton } from '@/components/ShareButton'
import {
  getUsage,
  hasFreeUsage,
  consumeUsage,
  getRemainingFree,
} from '@/lib/usage'
import type { ContentStyle, TopicCategory, GeneratedTitle } from '@/types'

export default function HomePage() {
  const [usage, setUsage] = useState(getUsage())
  const [titles, setTitles] = useState<GeneratedTitle[]>([])
  const [tips, setTips] = useState<string[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [showResult, setShowResult] = useState(false)
  const loadingRef = useRef(false)

  const refreshUsage = useCallback(() => {
    setUsage(getUsage())
  }, [])

  const handleGenerate = useCallback(
    async (data: {
      topic: string
      style: ContentStyle
      category: TopicCategory
      additionalInfo: string
    }) => {
      // 防止重复提交
      if (loadingRef.current) return

      setError(null)
      setIsLoading(true)
      loadingRef.current = true

      try {
        // 检查用量
        if (!hasFreeUsage()) {
          setError('免费次数已用完，升级会员继续使用')
          setIsLoading(false)
          loadingRef.current = false
          return
        }

        // 通过 API 路由生成（服务端自动判断演示模式/真实 AI）
        const res = await fetch('/api/generate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        })

        if (!res.ok) {
          const err = await res.json().catch(() => ({
            message: `请求失败 (${res.status})`,
          }))
          throw new Error(err.message || '生成失败，请重试')
        }

        const result = await res.json()

        // 消耗次数
        consumeUsage()
        refreshUsage()

        // 显示结果
        setTitles(result.titles ?? [])
        setTips(result.tips ?? [])
        setShowResult(true)
      } catch (err) {
        setError(err instanceof Error ? err.message : '生成失败，请重试')
      } finally {
        setIsLoading(false)
        loadingRef.current = false
      }
    },
    [refreshUsage]
  )

  const handleBack = useCallback(() => {
    setShowResult(false)
    setError(null)
  }, [])

  const handlePurchase = useCallback(
    (_plan: 'monthly' | 'lifetime') => {
      alert('🔥 会员开通\n\n添加微信：your_wechat_id\n备注"标题工具"即可开通')
    },
    []
  )

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 via-white to-purple-50">
      {/* 顶部导航 */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-3xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
              爆款标题
            </span>
            <span className="text-xs bg-pink-100 text-pink-600 px-2 py-0.5 rounded-full font-medium">
              AI
            </span>
          </div>
          <div className="flex items-center gap-3">
            <UsageCounter
              usedCount={usage.usedCount}
              maxFreeCount={usage.maxFreeCount}
              isPremium={usage.isPremium}
            />
            {!usage.isPremium && (
              <a
                href="#pricing"
                className="text-sm font-medium text-pink-500 hover:text-pink-600 transition-colors"
              >
                升级
              </a>
            )}
          </div>
        </div>
      </header>

      {/* 主内容区 */}
      <main className="max-w-3xl mx-auto px-4 py-8">
        {/* Hero */}
        {!showResult && !isLoading && (
          <div className="text-center mb-10">
            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight">
              输入主题，
              <span className="bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
                AI 秒出爆款标题
              </span>
            </h1>
            <p className="mt-3 text-base text-gray-500 max-w-lg mx-auto">
              基于小红书 100 万+ 爆款笔记分析，AI 生成高点击率标题
            </p>
            <p className="mt-2 text-sm text-amber-500 font-medium">
              🎯 在线体验 · 输入主题即可生成
            </p>
          </div>
        )}

        {/* 错误提示 */}
        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-start gap-3">
            <span className="text-lg shrink-0">⚠️</span>
            <div className="flex-1">
              <p>{error}</p>
              {error.includes('免费') && (
                <a
                  href="#pricing"
                  className="inline-block mt-2 text-sm font-medium text-pink-600 hover:text-pink-700 underline"
                >
                  查看会员方案 →
                </a>
              )}
            </div>
            <button
              onClick={() => setError(null)}
              className="text-red-400 hover:text-red-600 shrink-0"
              aria-label="关闭"
            >
              ✕
            </button>
          </div>
        )}

        {/* 结果或表单 */}
        {showResult && titles.length > 0 ? (
          <div>
            <ResultDisplay titles={titles} tips={tips} onBack={handleBack} />
            <ShareButton titles={titles} className="justify-center mt-4" />
            {!usage.isPremium && (
              <div className="mt-4 text-center">
                <a
                  href="#pricing"
                  className="inline-block px-6 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-pink-500 to-purple-500 text-white hover:from-pink-600 hover:to-purple-600 shadow-lg shadow-pink-200 transition-all"
                >
                  升级会员，无限生成 →
                </a>
              </div>
            )}
          </div>
        ) : (
          <div className="bg-white rounded-2xl p-6 md:p-8 shadow-xl shadow-gray-100/50 border border-gray-100">
            <GeneratorForm onSubmit={handleGenerate} isLoading={isLoading} />
          </div>
        )}

        {/* 付费区域 */}
        {!usage.isPremium && (
          <PricingSection
            remainingFree={getRemainingFree()}
            onPurchase={handlePurchase}
          />
        )}

        {/* 使用说明 */}
        {!showResult && (
          <section className="mt-16 text-center">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">
              为什么创作者都在用 AI 写标题？
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto">
              {[
                {
                  icon: '🚀',
                  title: '提升点击率',
                  desc: '好标题让点击率提升 3-10 倍',
                },
                {
                  icon: '⏱️',
                  title: '节省时间',
                  desc: '10 秒生成 5 个爆款标题',
                },
                {
                  icon: '📊',
                  title: '数据驱动',
                  desc: '基于百万爆款笔记的标题规律',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="p-5 rounded-xl bg-white border border-gray-100 hover:border-pink-100 hover:shadow-md transition-all"
                >
                  <div className="text-3xl mb-2">{item.icon}</div>
                  <h3 className="font-semibold text-gray-900 text-sm">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* 底部 */}
      <footer className="mt-16 border-t border-gray-100">
        <div className="max-w-3xl mx-auto px-4 py-8 text-center text-xs text-gray-400">
          <p>小红书爆款标题生成器 · 让每一条笔记都自带流量 ✨</p>
          <p className="mt-2 text-gray-300">
            <a href="#" className="hover:text-gray-400">
              使用条款
            </a>
            <span className="mx-2">·</span>
            <a href="#" className="hover:text-gray-400">
              隐私政策
            </a>
            <span className="mx-2">·</span>
            <a href="#" className="hover:text-gray-400">
              联系客服
            </a>
          </p>
        </div>
      </footer>
    </div>
  )
}