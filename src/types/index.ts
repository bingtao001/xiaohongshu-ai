/** 笔记风格类型 */
export type ContentStyle = '种草' | '干货' | '情感' | 'Vlog' | '测评'

/** 目标赛道 */
export type TopicCategory =
  | '美妆护肤'
  | '穿搭'
  | '美食探店'
  | '旅行'
  | '家居'
  | '母婴'
  | '读书'
  | '健身'
  | '数码'
  | '职场'
  | '情感'
  | '其他'

/** 生成请求 */
export interface GenerateRequest {
  topic: string
  style: ContentStyle
  category: TopicCategory
  additionalInfo?: string
}

/** 生成的标题 */
export interface GeneratedTitle {
  id: string
  title: string
  explanation: string
  formula: string
  score: number
}

/** 生成响应 */
export interface GenerateResponse {
  titles: GeneratedTitle[]
  tips: string[]
}

/** API 错误 */
export interface ApiError {
  code: string
  message: string
}

/** 用量信息 */
export interface UsageInfo {
  usedCount: number
  maxFreeCount: number
  isPremium: boolean
  expiresAt: string | null
}

/** 页面组件通用属性 */
export interface BaseProps {
  className?: string
}