import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/** 合并 Tailwind 类名（处理冲突） */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}

/** 生成唯一 ID */
export function uid(): string {
  return Math.random().toString(36).substring(2, 11)
}

/** 安全解析 JSON */
export function safeJsonParse<T>(json: string, fallback: T): T {
  try {
    return JSON.parse(json) as T
  } catch {
    return fallback
  }
}

/** 复制到剪贴板 */
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // Fallback for older browsers
    const textarea = document.createElement('textarea')
    textarea.value = text
    textarea.style.position = 'fixed'
    textarea.style.opacity = '0'
    document.body.appendChild(textarea)
    textarea.select()
    const result = document.execCommand('copy')
    document.body.removeChild(textarea)
    return result
  }
}

/** 构建分享文案（小红书专用格式） */
export function buildShareText(titles: { title: string; explanation: string }[]): string {
  const header = '🔥 我的AI标题助手帮我写的爆款标题，太绝了！\n\n'
  const body = titles
    .map((t, i) => `标题${i + 1}：${t.title}\n💡 ${t.explanation}`)
    .join('\n\n')
  const footer = '\n\n✨ 工具：小红书爆款标题生成器（戳我主页）'
  return header + body + footer
}

/** 评分星级显示 */
export function renderScore(score: number): string {
  const full = Math.floor(score / 2)
  const half = score % 2 >= 1 ? 1 : 0
  const empty = 5 - full - half
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty)
}