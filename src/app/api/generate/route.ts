import { NextRequest, NextResponse } from 'next/server'
import { generateTitles, getSampleTitles } from '@/lib/ai'
import type { GenerateRequest, GenerateResponse, ApiError } from '@/types'

function isDemoMode(): boolean {
  const key = process.env.AI_API_KEY
  // 无 Key / 占位 Key / 明确要求演示模式时使用示例数据
  if (!key) return true
  if (key.startsWith('sk-your') || key.includes('placeholder') || key.includes('your-key')) return true
  return process.env.DEMO_MODE === 'true'
}

function addIds(data: GenerateResponse): GenerateResponse {
  return {
    titles: data.titles.map((t, i) => ({
      ...t,
      id: t.id || `title-${Date.now()}-${i}`,
    })),
    tips: data.tips,
  }
}

/** POST /api/generate — 生成爆款标题 */
export async function POST(request: NextRequest) {
  // 1. 解析请求体
  let body: GenerateRequest
  try {
    body = await request.json()
  } catch {
    return NextResponse.json<ApiError>(
      { code: 'INVALID_JSON', message: '请求格式错误' },
      { status: 400 }
    )
  }

  // 2. 验证必填字段
  if (!body.topic || typeof body.topic !== 'string' || !body.topic.trim()) {
    return NextResponse.json<ApiError>(
      { code: 'MISSING_FIELD', message: '请输入笔记主题' },
      { status: 400 }
    )
  }

  if (!body.style) {
    return NextResponse.json<ApiError>(
      { code: 'MISSING_FIELD', message: '请选择内容风格' },
      { status: 400 }
    )
  }

  if (!body.category) {
    return NextResponse.json<ApiError>(
      { code: 'MISSING_FIELD', message: '请选择目标赛道' },
      { status: 400 }
    )
  }

  // 3. 演示模式：无 API Key 时返回示例数据
  if (isDemoMode()) {
    // 根据用户输入主题关键词微调示例标题
    const sample = getSampleTitles()
    const topic = body.topic.trim()

    // 生成个性化示例：基于用户输入生成定制标题
    const customizedTitles = [
      {
        id: `demo-1-${Date.now()}`,
        title: `后悔没早收藏！${topic}的5个宝藏推荐，99%的人不知道`,
        explanation: '悬念+数字+稀缺感引发好奇',
        formula: '后悔没早收藏！[主题]的[数字]个宝藏推荐',
        score: 9,
      },
      {
        id: `demo-2-${Date.now()}`,
        title: `谁懂啊！${topic}我去了3次还想再去...`,
        explanation: '情绪化表达+个人体验',
        formula: '谁懂啊！[主题]+个人体验+省略号',
        score: 8,
      },
      {
        id: `demo-3-${Date.now()}`,
        title: `${topic}｜跟着这份清单走，朋友以为我偷偷做了攻略`,
        explanation: '清单感+社交认同反差',
        formula: '[主题]｜清单+社交认同',
        score: 8,
      },
      {
        id: `demo-4-${Date.now()}`,
        title: `私藏！${topic}的5个绝佳去处，不分享我真的会谢`,
        explanation: '私藏感+情绪表达',
        formula: '私藏！[主题]+稀缺感+情绪表达',
        score: 7,
      },
      {
        id: `demo-5-${Date.now()}`,
        title: `被问爆了！${topic}看这篇就够了（附避雷指南）`,
        explanation: '社交证明+实用价值',
        formula: '被问爆了！[主题]+实用价值+附件',
        score: 8,
      },
    ]

    return NextResponse.json<GenerateResponse>({
      titles: customizedTitles,
      tips: sample.tips,
    })
  }

  // 4. 调用 AI
  const result = await generateTitles(body)

  if (!result.success) {
    const status = result.error.code === 'VALIDATION_ERROR' ? 400 : 500
    return NextResponse.json<ApiError>(result.error, { status })
  }

  // 5. 返回结果
  return NextResponse.json<GenerateResponse>(addIds(result.data))
}

/** GET /api/generate — 获取接口状态 */
export async function GET() {
  const config = {
    ai: Boolean(process.env.AI_API_KEY),
    model: process.env.AI_MODEL || 'gpt-4o-mini',
    demoMode: isDemoMode(),
    status: 'ok',
  }
  return NextResponse.json(config)
}