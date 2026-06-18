'use client'

import { useState, useCallback } from 'react'
import { cn } from '@/lib/utils'
import type { ContentStyle, TopicCategory, BaseProps } from '@/types'
import { CATEGORY_KEYWORDS } from '@/lib/prompts'

const STYLES: ContentStyle[] = ['种草', '干货', '情感', 'Vlog', '测评']
const CATEGORIES: TopicCategory[] = [
  '美妆护肤', '穿搭', '美食探店', '旅行', '家居',
  '母婴', '读书', '健身', '数码', '职场', '情感', '其他',
]

interface GeneratorFormProps extends BaseProps {
  onSubmit: (data: {
    topic: string
    style: ContentStyle
    category: TopicCategory
    additionalInfo: string
  }) => void
  isLoading: boolean
}

export function GeneratorForm({
  className,
  onSubmit,
  isLoading,
}: GeneratorFormProps) {
  const [topic, setTopic] = useState('')
  const [style, setStyle] = useState<ContentStyle>('种草')
  const [category, setCategory] = useState<TopicCategory>('旅行')
  const [additionalInfo, setAdditionalInfo] = useState('')
  const [showSample, setShowSample] = useState(false)

  const categoryKeywords = CATEGORY_KEYWORDS[category] ?? []

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault()
      if (!topic.trim() || isLoading) return
      onSubmit({ topic: topic.trim(), style, category, additionalInfo: additionalInfo.trim() })
    },
    [topic, style, category, additionalInfo, isLoading, onSubmit]
  )

  const fillSample = useCallback(() => {
    setTopic('周末北京小众打卡地推荐')
    setStyle('种草')
    setCategory('旅行')
    setAdditionalInfo('适合学生党，人均不超过100，最好拍照好看')
    setShowSample(true)
  }, [])

  return (
    <form onSubmit={handleSubmit} className={cn('space-y-6', className)}>
      {/* 示例填充提示 */}
      <button
        type="button"
        onClick={fillSample}
        className="text-sm text-pink-500 hover:text-pink-600 transition-colors"
      >
        💡 不知道怎么写？点我填入示例
      </button>

      {/* 主题输入 */}
      <div>
        <label htmlFor="topic" className="block text-sm font-medium text-gray-700 mb-1.5">
          笔记主题 <span className="text-red-500">*</span>
        </label>
        <input
          id="topic"
          type="text"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="例如：北京周末去哪玩、油皮夏日护肤..."
          maxLength={200}
          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-pink-400 focus:ring-2 focus:ring-pink-100 outline-none transition-all text-base placeholder:text-gray-300"
        />
        <p className="mt-1 text-xs text-gray-400 text-right">{topic.length}/200</p>
      </div>

      {/* 风格选择 */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          内容风格
        </label>
        <div className="flex flex-wrap gap-2">
          {STYLES.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStyle(s)}
              className={cn(
                'px-4 py-2 rounded-full text-sm font-medium transition-all border',
                style === s
                  ? 'bg-pink-500 text-white border-pink-500 shadow-md shadow-pink-200'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-pink-200 hover:text-pink-600'
              )}
            >
              {s === '种草' && '🌱 '}
              {s === '干货' && '📚 '}
              {s === '情感' && '💕 '}
              {s === 'Vlog' && '🎬 '}
              {s === '测评' && '📊 '}
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* 赛道选择 */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          目标赛道
        </label>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={cn(
                'px-3 py-1.5 rounded-lg text-sm transition-all border',
                category === c
                  ? 'bg-purple-500 text-white border-purple-500'
                  : 'bg-white text-gray-500 border-gray-200 hover:border-purple-200 hover:text-purple-600'
              )}
            >
              {c}
            </button>
          ))}
        </div>
        {categoryKeywords.length > 0 && (
          <p className="mt-1.5 text-xs text-gray-400">
            推荐关键词：{categoryKeywords.slice(0, 4).join(' · ')}
          </p>
        )}
      </div>

      {/* 补充信息 */}
      <div>
        <label htmlFor="additionalInfo" className="block text-sm font-medium text-gray-700 mb-1.5">
          补充信息 <span className="text-gray-400 font-normal">（选填，目标人群/卖点/语气偏好）</span>
        </label>
        <textarea
          id="additionalInfo"
          value={additionalInfo}
          onChange={(e) => setAdditionalInfo(e.target.value)}
          placeholder="例如：目标人群是大学生、主打性价比、想要轻松幽默的语气..."
          maxLength={500}
          rows={3}
          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-pink-400 focus:ring-2 focus:ring-pink-100 outline-none transition-all text-base resize-none placeholder:text-gray-300"
        />
        <p className="mt-1 text-xs text-gray-400 text-right">{additionalInfo.length}/500</p>
      </div>

      {/* 提交按钮 */}
      <button
        type="submit"
        disabled={!topic.trim() || isLoading}
        className={cn(
          'w-full py-3.5 rounded-xl text-base font-semibold transition-all',
          'shadow-lg shadow-pink-200',
          !topic.trim() || isLoading
            ? 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none'
            : 'bg-gradient-to-r from-pink-500 to-purple-500 text-white hover:from-pink-600 hover:to-purple-600 hover:shadow-xl hover:shadow-pink-200 active:scale-[0.98]'
        )}
      >
        {isLoading ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            AI 生成中...
          </span>
        ) : (
          '🚀 生成爆款标题'
        )}
      </button>
    </form>
  )
}