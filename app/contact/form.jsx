'use client'
import { useActionState } from 'react'
import { send } from './actions'
export default function Form({ services }) {
  const [state, action, pending] = useActionState(send, {})
  const v = state.values ?? {}
  if (state.ok) return <p role="status" className="panel">{state.message}</p>
  return (<form action={action}>
    <label>Full name<input name="name" required autoComplete="name" defaultValue={v.name} /></label>
    <label>Email<input name="email" type="email" required autoComplete="email" defaultValue={v.email} /></label>
    <label>Service<select name="service" required key={v.service} defaultValue={v.service ?? ''}><option value="" disabled>Choose one</option>{[...services, 'Other'].map(s => <option key={s}>{s}</option>)}</select></label>
    <label>Budget (optional)<input name="budget" defaultValue={v.budget} /></label>
    <label>Project description<textarea name="message" rows="6" required minLength="20" defaultValue={v.message} /></label>
    <label className="check"><input type="checkbox" name="consent" required /> I agree that Varnex Solutions may use these details to reply to me.</label>
    <input className="trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
    <p role="alert">{state.message}</p>
    <button className="btn" disabled={pending}>{pending ? 'Sending…' : 'Send enquiry'}</button>
  </form>)
}
