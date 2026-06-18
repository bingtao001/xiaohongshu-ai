'use client'

import { useState, useCallback } from 'react'
import { cn, copyToClipboard, buildShareText } from '@/lib/utils'
import type { GeneratedTitle, BaseProps } from '@/types'

interface ResultDisplayProps extends BaseProps {
  titles: GeneratedTitle[]
  tips: string[]
  onBack: () => void
}

export function ResultDisplay({
  className,
  titles,
  tips,
  onBack,
}: ResultDisplayProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const handleCopy = useCallback(
    async (title: GeneratedTitle) => {
      const ok = await copyToClipboard(title.title)
      if (ok) {
        setCopiedId(title.id)
        setTimeout(() => setCopiedId(null), 2000)
      }
    },
    []
  )

  const handleCopyAll = useCallback(async () => {
    const text = titles
      .map((t, i) => `标题${i + 1}：${t.title}\n💡 ${t.explanation}\n📐 ${t.formula}`)
      .join('\n\n')
    await copyToClipboard(text)
    setCopiedId('__all__')
    setTimeout(() => setCopiedId(null), 2000)
  }, [titles])

  const handleShare = useCallback(async () => {
    const text = buildShareText(titles.map((t) => ({ title: t.title, explanation: t.explanation })))
    await copyToClipboard(text)
    setCopiedId('__share__')
    setTimeout(() => setCopiedId(null), 2000)
  }, [titles])

  const scoreColor = (score: number) => {
    if (score >= 8) return 'text-green-600 bg-green-50 border-green-200'
    if (score >= 6) return 'text-yellow-600 bg-yellow-50 border-yellow-200'
    return 'text-gray-500 bg-gray-50 border-gray-200'
  }

  return (
    <div className={cn('space-y-6', className)}>
      {/* 标题列表 */}
      <div className="space-y-3">
        {titles.map((title, i) => (
          <div
            key={title.id}
            className="group relative p-4 rounded-xl border border-gray-100 bg-white hover:border-pink-200 hover:shadow-md transition-all"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-br from-pink-400 to-purple-400 text-white text-xs flex items-center justify-center font-bold">
                    {i + 1}
                  </span>
                  <span
                    className={cn(
                      'flex-shrink-0 px-2 py-0.5 rounded text-xs font-medium border',
                      scoreColor(title.score)
                    )}
                  >
                    {title.score}/10
                  </span>
                </div>
                <p className="text-base font-semibold text-gray-900 leading-relaxed">
                  {title.title}
                </p>
                <p className="mt-1 text-sm text-gray-500">{title.explanation}</p>
                <p className="mt-0.5 text-xs text-gray-400 font-mono">
                  📐 {title.formula}
                </p>
              </div>
              <button
                onClick={() => handleCopy(title)}
                className={cn(
                  'flex-shrink-0 px-3 py-1.5 rounded-lg text-sm transition-all',
                  copiedId === title.id
                    ? 'bg-green-50 text-green-600 border border-green-200'
                    : 'bg-gray-50 text-gray-500 border border-gray-200 hover:bg-pink-50 hover:text-pink-600 hover:border-pink-200'
                )}
              >
                {copiedId === title.id ? '✅ 已复制' : '📋 复制'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* 操作按钮组 */}
      <div className="flex flex-wrap gap-3 pt-2">
        <button
          onClick={handleCopyAll}
          className={cn(
            'px-4 py-2 rounded-xl text-sm font-medium transition-all border',
            copiedId === '__all__'
              ? 'bg-green-50 text-green-600 border-green-200'
              : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50 hover:border-gray-300'
          )}
        >
          {copiedId === '__all__' ? '✅ 已复制全部' : '📋 复制全部'}
        </button>
        <button
          onClick={handleShare}
          className={cn(
            'px-4 py-2 rounded-xl text-sm font-medium transition-all border',
            copiedId === '__share__'
              ? 'bg-green-50 text-green-600 border-green-200'
              : 'bg-white text-gray-600 border-gray-200 hover:bg-red-50 hover:border-red-200'
          )}
        >
          {copiedId === '__share__' ? '✅ 分享文案已复制' : '📤 分享到小红书'}
        </button>
        <button
          onClick={onBack}
          className="px-4 py-2 rounded-xl text-sm font-medium bg-white text-gray-500 border border-gray-200 hover:bg-gray-50 hover:border-gray-300 transition-all"
        >
          ← 继续生成
        </button>
      </div>

      {/* 优化建议 */}
      {tips.length > 0 && (
        <div className="p-4 rounded-xl bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200">
          <h3 className="text-sm font-semibold text-amber-800 mb-2">
            💡 标题优化小贴士
          </h3>
          <ul className="space-y-1">
            {tips.map((tip, i) => (
              <li key={i} className="text-sm text-amber-700 flex items-start gap-2">
                <span className="mt-0.5">·</span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* 底部引导 */}
      <div className="text-center pt-2 pb-4">
        <p className="text-sm text-gray-400">
          觉得好用？分享给一起做小红书的朋友 🎉
        </p>
      </div>
    </div>
  )
}