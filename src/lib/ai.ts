import { generateText } from 'ai'
import { createOpenAI } from '@ai-sdk/openai'
import { SYSTEM_PROMPT, buildTitlePrompt } from './prompts'
import type { GenerateRequest, GenerateResponse, ApiError } from '@/types'
import { safeJsonParse } from './utils'

/** OpenAI 兼容客户端（支持多种国产模型） */
function createClient() {
  // 优先使用用户自定义的 API 配置
  const baseURL = process.env.AI_API_BASE_URL || 'https://api.openai.com/v1'
  const apiKey = process.env.AI_API_KEY || ''
  const model = process.env.AI_MODEL || 'gpt-4o-mini'

  const provider = createOpenAI({
    baseURL,
    apiKey,
  })

  return { model: provider(model), modelName: model }
}

/** 验证生成请求 */
function validateRequest(req: GenerateRequest): string | null {
  if (!req.topic || req.topic.trim().length < 2) {
    return '请输入笔记主题（至少2个字符）'
  }
  if (req.topic.length > 200) {
    return '主题太长了，请控制在200字以内'
  }
  if (req.additionalInfo && req.additionalInfo.length > 500) {
    return '补充信息太长，请控制在500字以内'
  }
  return null
}

/** 调用 AI 生成爆款标题 */
export async function generateTitles(request: GenerateRequest): Promise<
  | { success: true; data: GenerateResponse }
  | { success: false; error: ApiError }
> {
  // 1. 验证输入
  const validationError = validateRequest(request)
  if (validationError) {
    return {
      success: false,
      error: { code: 'VALIDATION_ERROR', message: validationError },
    }
  }

  // 2. 检查 API 配置
  if (!process.env.AI_API_KEY) {
    return {
      success: false,
      error: {
        code: 'CONFIG_ERROR',
        message: '系统暂未配置 AI 服务，请联系管理员',
      },
    }
  }

  // 3. 调用 AI
  try {
    const { model } = createClient()
    const userPrompt = buildTitlePrompt(request)

    const result = await generateText({
      model,
      system: SYSTEM_PROMPT,
      prompt: userPrompt,
      temperature: 0.8,
    })

    // 4. 解析响应
    const text = result.text.trim()
    const parsed = safeJsonParse<GenerateResponse | null>(text, null)

    if (!parsed || !Array.isArray(parsed.titles) || parsed.titles.length === 0) {
      // 尝试从文本中提取 JSON
      const jsonMatch = text.match(/\{[\s\S]*\}/)
      if (jsonMatch) {
        const extracted = safeJsonParse<GenerateResponse | null>(jsonMatch[0], null)
        if (extracted && Array.isArray(extracted.titles)) {
          return { success: true, data: extracted }
        }
      }
      return {
        success: false,
        error: {
          code: 'PARSE_ERROR',
          message: 'AI 返回格式异常，请重试',
        },
      }
    }

    return { success: true, data: parsed }
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'AI 服务调用失败，请稍后重试'
    return {
      success: false,
      error: { code: 'AI_SERVICE_ERROR', message },
    }
  }
}

/** 免费生成示例标题（无需 API Key，纯前端展示） */
export function getSampleTitles(): GenerateResponse {
  return {
    titles: [
      {
        id: 'sample-1',
        title: '后悔没早收藏！北京5个99%的人不知道的宝藏小店',
        explanation: '悬念+数字+稀缺感引发好奇',
        formula: '后悔没早收藏！[数字]个99%的人不知道的[名词]',
        score: 9,
      },
      {
        id: 'sample-2',
        title: '周末去哪？这5家店我去了3次还想再去...',
        explanation: '设问+个人体验增加信任',
        formula: '[设问]+[数字]+[个人体验]+省略号',
        score: 8,
      },
      {
        id: 'sample-3',
        title: '北京探店｜均价30的宝藏小店，朋友以为我去了韩国',
        explanation: '价格锚点+社交认同',
        formula: '[地点]+[价格锚点]+[反差感]',
        score: 9,
      },
      {
        id: 'sample-4',
        title: '在北京5年私藏清单｜这8家店我不舍得分享',
        explanation: '时间积累+稀缺感',
        formula: '[时间]+私藏清单｜[数字]个[稀缺感]',
        score: 8,
      },
      {
        id: 'sample-5',
        title: '被问疯了！北京这5家神仙小店，人均30吃到撑',
        explanation: '社交证明+超值感',
        formula: '被问疯了！[地点][数字]个[修饰词]小店',
        score: 8,
      },
    ],
    tips: [
      '标题开头用"后悔""绝了""被问疯了"等情绪词，点击率更高',
      '数字用奇数（3、5、7）比偶数更有说服力',
      '加入个人体验（"我去了3次"）增加真实感',
      '用"99%的人不知道"制造稀缺和信息差',
    ],
  }
}