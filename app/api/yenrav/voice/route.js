import { allowed, error, instructions } from '../../../../lib/yenrav'

export async function POST(req) {
  const key = process.env.OPENAI_API_KEY
  if (!key) return error('Voice is not set up yet.', 503)
  if (!(await allowed(req, 'voice', 3))) return error('Too many calls. Try again in a few minutes.', 429)
  const sdp = await req.text()
  if (!sdp.startsWith('v=0') || sdp.length > 20000) return error('Invalid call request.', 400)
  const form = new FormData()
  form.set('sdp', sdp)
  form.set('session', JSON.stringify({ type: 'realtime', model: process.env.OPENAI_REALTIME_MODEL || 'gpt-realtime-2.1', instructions, audio: { output: { voice: 'marin' } } }))
  const res = await fetch('https://api.openai.com/v1/realtime/calls', { method: 'POST', headers: { Authorization: `Bearer ${key}` }, body: form })
  if (!res.ok) {
    console.error('OpenAI voice', res.status)
    return error('The call could not start. Please try again.', 502)
  }
  return new Response(await res.text(), { headers: { 'Content-Type': 'application/sdp' } })
}
