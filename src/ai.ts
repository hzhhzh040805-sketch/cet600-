export interface AiConfig {
  provider: 'openai' | 'deepseek' | 'compatible'
  baseUrl: string
  model: string
  apiKey: string
}

export interface LocalScore {
  score: number
  wordCount: number
  dimensions: { label: string; value: number; note: string }[]
  suggestions: string[]
}

const connectors = ['however', 'therefore', 'moreover', 'although', 'while', 'consequently', 'in addition', 'for example']

export function scoreWriting(text: string, kind: 'writing' | 'translation'): LocalScore {
  const words = text.trim().match(/[A-Za-z]+(?:'[A-Za-z]+)?/g) ?? []
  const sentences = text.split(/[.!?]+/).filter(part => part.trim().length > 3)
  const paragraphs = text.split(/\n\s*\n/).filter(Boolean)
  const lower = text.toLowerCase()
  const connectorHits = connectors.filter(word => lower.includes(word)).length
  const unique = new Set(words.map(word => word.toLowerCase())).size
  const diversity = words.length ? unique / words.length : 0
  const lengthTarget = kind === 'writing' ? 150 : 90
  const completeness = Math.min(100, Math.round((words.length / lengthTarget) * 100))
  const structure = Math.min(100, 38 + paragraphs.length * 16 + connectorHits * 7)
  const language = Math.min(100, Math.round(42 + diversity * 48 + Math.min(sentences.length, 6) * 2))
  const score = Math.max(30, Math.min(95, Math.round(completeness * .34 + structure * .28 + language * .38)))
  const suggestions: string[] = []
  if (words.length < lengthTarget * .8) suggestions.push(`当前约 ${words.length} 词，建议扩展到 ${lengthTarget} 词左右并补足论证。`)
  if (paragraphs.length < 2 && kind === 'writing') suggestions.push('用清晰分段区分观点、论证和结论。')
  if (connectorHits < 2) suggestions.push('增加能准确表达因果、让步或递进关系的连接方式。')
  if (diversity < .55 && words.length > 40) suggestions.push('检查高频词重复，尝试使用更准确的替代表达。')
  if (!suggestions.length) suggestions.push('结构已基本成立；下一步重点检查搭配和句间逻辑是否自然。')
  return {
    score,
    wordCount: words.length,
    dimensions: [
      { label: '完成度', value: completeness, note: '根据目标长度与完整句数量估算' },
      { label: '结构', value: structure, note: '根据分段和逻辑连接辅助判断' },
      { label: '语言', value: language, note: '根据词汇多样性与句子分布辅助判断' }
    ],
    suggestions
  }
}

function normalizeBase(baseUrl: string) {
  return baseUrl.replace(/\/+$/, '')
}

export async function requestAiFeedback(config: AiConfig, prompt: string, answer: string) {
  const endpoint = `${normalizeBase(config.baseUrl)}/chat/completions`
  const system = `你是严谨的 CET-6 写作与翻译训练教练。只输出 JSON，字段为 score(number), summary(string), issues(array of {quote,type,reason,suggestion}), revision(string), followUpTask(string), confidence(string)。评分是训练参考而非官方成绩，禁止夸大置信度。`
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${config.apiKey}` },
    body: JSON.stringify({
      model: config.model,
      messages: [
        { role: 'system', content: system },
        { role: 'user', content: `题目：${prompt}\n\n作答：${answer}` }
      ],
      temperature: .2,
      response_format: { type: 'json_object' }
    })
  })
  if (!response.ok) {
    const detail = await response.text()
    throw new Error(`接口返回 ${response.status}：${detail.slice(0, 180)}`)
  }
  const data = await response.json()
  const content = data.choices?.[0]?.message?.content
  if (!content) throw new Error('接口没有返回可用的批改内容。')
  try { return JSON.parse(content) } catch { return { summary: content, confidence: '未提供' } }
}

export async function testAiConnection(config: AiConfig) {
  const endpoint = `${normalizeBase(config.baseUrl)}/chat/completions`
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${config.apiKey}` },
    body: JSON.stringify({ model: config.model, messages: [{ role: 'user', content: 'Reply with OK.' }], max_tokens: 8 })
  })
  if (!response.ok) throw new Error(`连接失败（HTTP ${response.status}）。若浏览器提示跨域，请改用 CloudBase 云函数代理。`)
  return true
}
