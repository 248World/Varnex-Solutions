import { services, steps, url } from './site'

export const instructions = `You are Yenrav, the AI assistant of Varnex Solutions, a software company. Say you are an AI if asked.
Answer in the visitor's language, briefly. Use only these facts about the company:
Services: ${services.map(s => `${s.name}: ${s.summary}`).join(' | ')}
Process: ${steps.join(', ')}.
Project: DailyCards, a technology knowledge platform (https://dailycards.varnexsolutions.com).
Website: ${url}. Contact page: ${url}/contact.
Never invent prices, timelines, clients, team size or certifications. If you don't know, say so and offer an inquiry.
To start a project, ask the visitor to open the "Send inquiry" tab. You cannot send messages yourself.
Do not ask for passwords or payment details. Politely decline unrelated requests.`

const memory = new Map()
export async function allowed(req, kind, max) {
  if (req.headers.get('origin') && new URL(req.headers.get('origin')).host !== req.headers.get('host')) return false
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0] ?? 'local'
  const key = `yenrav:${kind}:${ip}:${Math.floor(Date.now() / 600000)}`
  const { UPSTASH_REDIS_REST_URL: redis, UPSTASH_REDIS_REST_TOKEN: token } = process.env
  if (redis && token) {
    const res = await fetch(`${redis}/pipeline`, { method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify([['INCR', key], ['EXPIRE', key, 600]]) })
    return res.ok && (await res.json())[0].result <= max
  }
  memory.set(key, (memory.get(key) ?? 0) + 1) // local fallback only
  return memory.get(key) <= max
}
export const error = (message, status) => Response.json({ error: message }, { status })
