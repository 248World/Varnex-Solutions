import { z } from 'zod'
import { allowed, error, instructions } from '../../../../lib/yenrav'

const schema = z.array(z.object({ role: z.enum(['user', 'assistant']), content: z.string().min(1).max(4000) })).min(1).max(20)

export async function POST(req) {
  const { OPENAI_API_KEY: key, OPENAI_TEXT_MODEL: model } = process.env
  if (!key || !model) return error('Yenrav is not set up yet.', 503)
  if (!(await allowed(req, 'chat', 20))) return error('Too many messages. Try again in a few minutes.', 429)
  const parsed = schema.safeParse((await req.json().catch(() => null))?.messages)
  if (!parsed.success) return error('That message could not be read.', 400)
  const res = await fetch('https://api.openai.com/v1/responses', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ model, instructions, input: parsed.data, stream: true, store: false, max_output_tokens: 800 }),
    signal: req.signal,
  })
  if (!res.ok) {
    console.error('OpenAI chat', res.status)
    return error('Yenrav could not reply. Please try again.', 502)
  }
  let buffer = ''
  const text = new TransformStream({
    transform(chunk, out) {
      const lines = (buffer + chunk).split('\n')
      buffer = lines.pop()
      for (const line of lines) {
        if (!line.startsWith('data: {')) continue
        const event = JSON.parse(line.slice(6))
        if (event.type === 'response.output_text.delta') out.enqueue(event.delta)
      }
    },
  })
  const body = res.body.pipeThrough(new TextDecoderStream()).pipeThrough(text).pipeThrough(new TextEncoderStream())
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' } })
}
