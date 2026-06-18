'use client'

import { useState, useCallback } from 'react'
import { cn, copyToClipboard, buildShareText } from '@/lib/utils'
import type { GeneratedTitle, BaseProps } from '@/types'

interface ShareButtonProps extends BaseProps {
  titles: GeneratedTitle[]
}

type SharePlatform = 'xiaohongshu' | 'wechat' | 'copy'

const SHARE_LABELS: Record<SharePlatform, { label: string; icon: string; color: string }> = {
  xiaohongshu: { label: '小红书', icon: '📕', color: 'bg-red-50 text-red-600 border-red-200 hover:bg-red-100' },
  wechat: { label: '微信', icon: '💬', color: 'bg-green-50 text-green-600 border-green-200 hover:bg-green-100' },
  copy: { label: '复制文案', icon: '📋', color: 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100' },
}

export function ShareButton({ className, titles }: ShareButtonProps) {
  const [copied, setCopied] = useState(false)

  const handleShare = useCallback(
    async (platform: SharePlatform) => {
      if (titles.length === 0) return

      const shareText = buildShareText(titles.map((t) => ({
        title: t.title,
        explanation: t.explanation,
      })))

      if (platform === 'copy') {
        const ok = await copyToClipboard(shareText)
        if (ok) {
          setCopied(true)
          setTimeout(() => setCopied(false), 2000)
        }
        return
      }

      // 小红书/微信：复制文案，用户手动粘贴
      const ok = await copyToClipboard(shareText)
      if (ok) {
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      }
    },
    [titles]
  )

  if (titles.length === 0) return null

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <span className="text-xs text-gray-400 mr-1">分享到</span>
      {(Object.entries(SHARE_LABELS) as [SharePlatform, typeof SHARE_LABELS[SharePlatform]][]).map(
        ([platform, meta]) => (
          <button
            key={platform}
            onClick={() => handleShare(platform)}
            className={cn(
              'px-3 py-1.5 rounded-lg text-xs font-medium border transition-all',
              copied ? 'bg-green-50 text-green-600 border-green-200' : meta.color
            )}
          >
            {copied ? '✅ 已复制' : `${meta.icon} ${meta.label}`}
          </button>
        )
      )}
    </div>
  )
}