'use server'
import { headers } from 'next/headers'
import { z } from 'zod'
const schema = z.object({
  name: z.string().trim().min(2, 'Enter your name.').max(100),
  email: z.string().trim().email('Enter a valid email address.').max(200),
  service: z.string().min(1, 'Choose a service.').max(60),
  budget: z.string().max(100),
  message: z.string().trim().min(20, 'Describe your project in at least 20 characters.').max(4000),
  consent: z.literal('on', { errorMap: () => ({ message: 'Please accept so we can reply.' }) }),
})
const hits = new Map() // per server instance; use a shared store for strict limits
export async function send(_, form) {
  const values = Object.fromEntries(form)
  const fail = message => ({ message, values })
  if (values.website) return fail('Your message could not be sent.')
  const parsed = schema.safeParse(values)
  if (!parsed.success) return fail(parsed.error.issues[0].message)
  const ip = (await headers()).get('x-forwarded-for')?.split(',')[0] ?? 'local'
  const recent = (hits.get(ip) ?? []).filter(t => Date.now() - t < 600000)
  if (recent.length >= 3) return fail('Too many messages. Try again in 10 minutes.')
  hits.set(ip, [...recent, Date.now()])
  const { RESEND_API_KEY: key, CONTACT_TO: to, CONTACT_FROM: from } = process.env
  if (!key || !to || !from) return fail('The form is not set up yet. Your message was not sent.')
  const d = parsed.data
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from, to, reply_to: d.email, subject: `New enquiry: ${d.service}`, text: `Name: ${d.name}\nEmail: ${d.email}\nBudget: ${d.budget || '-'}\n\n${d.message}` }),
    })
    if (!res.ok) throw new Error(`Resend ${res.status}`)
  } catch (e) {
    console.error(e.message)
    return fail('Your message could not be sent. Please try again.')
  }
  return { ok: true, message: 'Thank you. Your message has been sent.' }
}
