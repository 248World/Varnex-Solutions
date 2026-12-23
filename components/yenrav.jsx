'use client'
import { useEffect, useRef, useState } from 'react'
import Form from '../app/contact/form'

const MAX_CALL = 5 * 60 * 1000

export default function Yenrav({ services }) {
  const [open, setOpen] = useState(false)
  const [tab, setTab] = useState('chat')
  const [messages, setMessages] = useState([])
  const [busy, setBusy] = useState(false)
  const [call, setCall] = useState('off')
  const [problem, setProblem] = useState('')
  const live = useRef(null)
  const end = useRef(null)

  useEffect(() => { end.current?.scrollIntoView({ block: 'nearest' }) }, [messages])
  useEffect(() => () => hangUp(), [])

  async function ask(e) {
    e.preventDefault()
    const form = e.currentTarget
    const content = new FormData(form).get('q').trim()
    if (!content || busy) return
    const history = [...messages, { role: 'user', content }]
    setMessages(history); setBusy(true); setProblem(''); form.reset()
    try {
      const res = await fetch('/api/yenrav/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: history.slice(-19) }) })
      if (!res.ok) throw new Error((await res.json()).error)
      const reader = res.body.pipeThrough(new TextDecoderStream()).getReader()
      let reply = ''
      for (;;) {
        const { value, done } = await reader.read()
        if (done) break
        reply += value
        setMessages([...history, { role: 'assistant', content: reply.slice(0, 4000) }])
      }
      if (!reply) throw new Error('Yenrav sent no reply. Please try again.')
    } catch (err) {
      setProblem(err.message)
    } finally {
      setBusy(false)
    }
  }

  function hangUp() {
    const c = live.current
    live.current = null
    if (c) {
      clearTimeout(c.timer)
      c.mic?.getTracks().forEach(t => t.stop())
      c.peer?.close()
    }
    setCall('off')
  }

  async function startCall() {
    const c = {}
    live.current = c
    setCall('connecting'); setProblem('')
    try {
      c.mic = await navigator.mediaDevices.getUserMedia({ audio: true })
      if (live.current !== c) return c.mic.getTracks().forEach(t => t.stop())
      c.peer = new RTCPeerConnection()
      const audio = new Audio()
      audio.autoplay = true
      c.peer.ontrack = e => { audio.srcObject = e.streams[0] }
      c.peer.onconnectionstatechange = () => {
        const s = c.peer.connectionState
        if (s === 'connected') setCall('on')
        if (s === 'failed') { hangUp(); setProblem('The call dropped. Please try again.') }
      }
      c.mic.getTracks().forEach(t => c.peer.addTrack(t, c.mic))
      c.peer.createDataChannel('oai-events')
      await c.peer.setLocalDescription(await c.peer.createOffer())
      const res = await fetch('/api/yenrav/voice', { method: 'POST', headers: { 'Content-Type': 'application/sdp' }, body: c.peer.localDescription.sdp })
      if (!res.ok) throw new Error((await res.json()).error)
      const sdp = await res.text()
      if (live.current !== c) return
      await c.peer.setRemoteDescription({ type: 'answer', sdp })
      c.timer = setTimeout(hangUp, MAX_CALL)
    } catch (err) {
      if (live.current !== c) return
      hangUp()
      setProblem(err.name === 'NotAllowedError' ? 'Microphone access is blocked. Allow it in your browser settings, or type instead.'
        : err.name === 'NotFoundError' ? 'No microphone was found. You can type instead.' : err.message)
    }
  }

  const close = () => { hangUp(); setOpen(false) }

  if (!open) return <button className="btn yen-open" onClick={() => setOpen(true)}>Ask Yenrav</button>
  return (
    <section className="yen" role="dialog" aria-label="Yenrav assistant" onKeyDown={e => e.key === 'Escape' && close()}>
      <div className="yen-bar"><strong>Yenrav <small>AI assistant</small></strong><button onClick={close}>Close</button></div>
      <div className="yen-bar">
        <button aria-pressed={tab === 'chat'} onClick={() => setTab('chat')}>Chat</button>
        <button aria-pressed={tab === 'lead'} onClick={() => setTab('lead')}>Send inquiry</button>
      </div>
      <div className="yen-body" hidden={tab !== 'lead'}><Form services={services} /></div>
      {tab === 'chat' && (<>
        <div className="yen-body" aria-live="polite">
          <p>Ask about our services. Chats and calls are processed by OpenAI. <a href="/privacy">Privacy</a></p>
          {messages.map((m, i) => <div key={i} className={`yen-msg ${m.role}`}>{m.content}</div>)}
          {busy && messages.at(-1)?.role === 'user' && <p>Yenrav is typing…</p>}
          <div ref={end} />
        </div>
        <p role="alert" className="yen-error">{problem}</p>
        <button className="btn ghost" onClick={call === 'off' ? startCall : hangUp}>
          {call === 'off' ? 'Start voice call' : call === 'connecting' ? 'Connecting… tap to cancel' : 'End call'}
        </button>
        <form className="yen-ask" onSubmit={ask}>
          <input name="q" aria-label="Your message" placeholder="Type a message" maxLength={2000} autoComplete="off" autoFocus />
          <button className="btn" disabled={busy}>Send</button>
        </form>
      </>)}
    </section>
  )
}
