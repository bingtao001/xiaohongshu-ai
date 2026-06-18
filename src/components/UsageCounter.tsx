'use client'

import { cn } from '@/lib/utils'
import type { BaseProps } from '@/types'

interface UsageCounterProps extends BaseProps {
  usedCount: number
  maxFreeCount: number
  isPremium: boolean
}

export function UsageCounter({
  className,
  usedCount,
  maxFreeCount,
  isPremium,
}: UsageCounterProps) {
  const remaining = Math.max(0, maxFreeCount - usedCount)
  const progress = Math.min((usedCount / maxFreeCount) * 100, 100)

  if (isPremium) {
    return (
      <div
        className={cn(
          'inline-flex items-center gap-1.5 px-3 py-1 rounded-full',
          'bg-gradient-to-r from-yellow-50 to-amber-50 border border-yellow-200',
          className
        )}
      >
        <span className="text-yellow-500 text-sm">👑</span>
        <span className="text-xs font-medium text-yellow-700">会员无限用</span>
      </div>
    )
  }

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <div className="flex-1 h-2 rounded-full bg-gray-100 overflow-hidden min-w-[60px]">
        <div
          className={cn(
            'h-full rounded-full transition-all duration-500',
            remaining > 0 ? 'bg-gradient-to-r from-pink-400 to-purple-400' : 'bg-gray-300'
          )}
          style={{ width: `${progress}%` }}
        />
      </div>
      <span className={cn(
        'text-xs font-medium whitespace-nowrap',
        remaining > 0 ? 'text-gray-500' : 'text-red-500'
      )}>
        {remaining > 0 ? `免费剩 ${remaining} 次` : '已用完'}
      </span>
    </div>
  )
}