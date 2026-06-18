'use client'

import type { UsageInfo } from '@/types'

const STORAGE_KEY = 'xhs-title-usage'
const FREE_LIMIT = 3

interface StoredData {
  usedCount: number
  isPremium: boolean
  expiresAt: string | null
}

function getDefaultData(): StoredData {
  return { usedCount: 0, isPremium: false, expiresAt: null }
}

function readStorage(): StoredData {
  if (typeof window === 'undefined') return getDefaultData()
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return getDefaultData()
    return JSON.parse(raw) as StoredData
  } catch {
    return getDefaultData()
  }
}

function writeStorage(data: StoredData): void {
  if (typeof window === 'undefined') return
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

/** 获取当前用量 */
export function getUsage(): UsageInfo {
  const data = readStorage()
  return {
    usedCount: data.usedCount,
    maxFreeCount: FREE_LIMIT,
    isPremium: data.isPremium,
    expiresAt: data.expiresAt,
  }
}

/** 检查是否还有免费次数 */
export function hasFreeUsage(): boolean {
  const data = readStorage()
  if (data.isPremium) return true
  return data.usedCount < FREE_LIMIT
}

/** 消耗一次使用次数 */
export function consumeUsage(): boolean {
  const data = readStorage()
  if (data.isPremium) return true
  if (data.usedCount >= FREE_LIMIT) return false
  writeStorage({ ...data, usedCount: data.usedCount + 1 })
  return true
}

/** 重置为免费用户（测试用） */
export function resetUsage(): void {
  writeStorage(getDefaultData())
}

/** 激活付费用户 */
export function activatePremium(durationDays: number = 30): void {
  const expiresAt = new Date()
  expiresAt.setDate(expiresAt.getDate() + durationDays)
  writeStorage({
    usedCount: 0,
    isPremium: true,
    expiresAt: expiresAt.toISOString(),
  })
}

/** 获取剩余免费次数 */
export function getRemainingFree(): number {
  const data = readStorage()
  if (data.isPremium) return Infinity
  return Math.max(0, FREE_LIMIT - data.usedCount)
}

/** 构建付费落地页 URL（替换为你自己的链接） */
export function getPaymentUrl(): string {
  // 第一阶段：用爱发电 / 知识星球 / 直接收款码
  // 后续换成微信支付/支付宝
  return process.env.NEXT_PUBLIC_PAYMENT_URL || '#pricing'
}