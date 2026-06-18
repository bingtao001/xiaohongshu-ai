'use client'

import { useState, useCallback } from 'react'
import { cn } from '@/lib/utils'
import type { BaseProps } from '@/types'

interface PricingSectionProps extends BaseProps {
  remainingFree: number
  onPurchase: (plan: 'monthly' | 'lifetime') => void
}

const PLANS = [
  {
    id: 'free' as const,
    name: '免费体验',
    price: '¥0',
    period: '',
    features: [
      '3次免费生成',
      '基础标题公式',
      '手动复制结果',
    ],
    highlighted: false,
  },
  {
    id: 'monthly' as const,
    name: '月度会员',
    price: '¥29',
    period: '/月',
    features: [
      '无限次生成',
      '所有标题公式库',
      '一键复制全部',
      '分享到小红书',
      '每日热词推荐',
      '微信专属群',
    ],
    highlighted: true,
  },
  {
    id: 'lifetime' as const,
    name: '永久会员',
    price: '¥99',
    period: '一次付费',
    features: [
      '月度会员全部权益',
      '永久有效',
      '未来功能免费升级',
      '一对一运营咨询',
    ],
    highlighted: false,
  },
]

export function PricingSection({
  className,
  remainingFree,
  onPurchase,
}: PricingSectionProps) {
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'lifetime'>('monthly')

  const handlePurchase = useCallback(() => {
    onPurchase(selectedPlan)
  }, [selectedPlan, onPurchase])

  return (
    <section id="pricing" className={cn('scroll-mt-20', className)}>
      {/* 分隔线 */}
      <div className="flex items-center gap-4 my-8">
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-pink-200 to-transparent" />
        <span className="text-sm font-medium text-pink-500">升级会员 · 解锁全部</span>
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-pink-200 to-transparent" />
      </div>

      {/* 剩余免费次数提醒 */}
      {remainingFree > 0 && (
        <div className="text-center mb-6">
          <span className="inline-block px-4 py-1.5 rounded-full bg-green-50 text-green-700 text-sm font-medium border border-green-200">
            还剩 {remainingFree} 次免费机会
          </span>
        </div>
      )}

      {/* 套餐卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl mx-auto">
        {PLANS.map((plan) => (
          <div
            key={plan.id}
            className={cn(
              'relative rounded-2xl p-6 border transition-all',
              plan.highlighted
                ? 'border-pink-400 bg-gradient-to-b from-pink-50 to-white shadow-xl shadow-pink-100 scale-105'
                : 'border-gray-200 bg-white hover:border-pink-200 hover:shadow-md'
            )}
          >
            {plan.highlighted && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 bg-gradient-to-r from-pink-500 to-purple-500 text-white text-xs font-semibold rounded-full">
                推荐
              </div>
            )}

            <div className="text-center mb-4">
              <h3 className="text-lg font-bold text-gray-900">{plan.name}</h3>
              <div className="mt-2">
                <span className="text-3xl font-extrabold">{plan.price}</span>
                <span className="text-gray-500 text-sm">{plan.period}</span>
              </div>
            </div>

            <ul className="space-y-2 mb-6">
              {plan.features.map((f) => (
                <li key={f} className="text-sm text-gray-600 flex items-center gap-2">
                  <span className="text-pink-400">✓</span>
                  {f}
                </li>
              ))}
            </ul>

            {plan.id !== 'free' && (
              <button
                onClick={() => {
                  setSelectedPlan(plan.id)
                  handlePurchase()
                }}
                className={cn(
                  'w-full py-2.5 rounded-xl text-sm font-semibold transition-all',
                  plan.highlighted
                    ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white hover:from-pink-600 hover:to-purple-600 shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                )}
              >
                {plan.id === 'monthly' ? '立即开通' : '一步到位'}
              </button>
            )}
          </div>
        ))}
      </div>

      {/* 支付说明 */}
      <div className="mt-6 text-center">
        <p className="text-xs text-gray-400">
          💳 支持微信支付 / 支付宝 / 爱发电
        </p>
        <p className="text-xs text-gray-400 mt-1">
          付款后自动解锁，不满意 24 小时内全额退款
        </p>
      </div>
    </section>
  )
}