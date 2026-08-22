'use strict'

const PROVIDERS = {
  openai: { baseUrl: 'https://api.openai.com/v1', keyEnv: 'OPENAI_API_KEY' },
  deepseek: { baseUrl: 'https://api.deepseek.com', keyEnv: 'DEEPSEEK_API_KEY' }
}

exports.main = async function main(event) {
  const origin = event.headers?.origin || event.headers?.Origin || ''
  const allowedOrigin = process.env.ALLOWED_ORIGIN || origin
  const headers = {
    'Access-Control-Allow-Origin': allowedOrigin,
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Content-Type': 'application/json'
  }
  if (event.httpMethod === 'OPTIONS') return { statusCode: 204, headers, body: '' }
  try {
    const payload = typeof event.body === 'string' ? JSON.parse(event.body) : event.body
    const provider = PROVIDERS[payload.provider]
    if (!provider) return { statusCode: 400, headers, body: JSON.stringify({ error: 'Unsupported provider.' }) }
    const apiKey = process.env[provider.keyEnv]
    if (!apiKey) return { statusCode: 503, headers, body: JSON.stringify({ error: `${provider.keyEnv} is not configured.` }) }
    const response = await fetch(`${provider.baseUrl}/chat/completions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({ model: payload.model, messages: payload.messages, temperature: .2, response_format: { type: 'json_object' } })
    })
    const body = await response.text()
    return { statusCode: response.status, headers, body }
  } catch (error) {
    return { statusCode: 500, headers, body: JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown proxy error.' }) }
  }
}
