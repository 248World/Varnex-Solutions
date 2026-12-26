'use client'
import { useEffect, useRef, useState } from 'react'
import Form from '../app/contact/form'

// Opens the inquiry form over the page for any link to /contact.
export default function Popup({ services }) {
  const dialog = useRef(null)
  const [view, setView] = useState({ id: 0, title: 'Start a project' })

  useEffect(() => {
    const onClick = e => {
      const link = e.target.closest?.('a[href="/contact"]')
      if (!link || e.button || e.metaKey || e.ctrlKey || e.shiftKey || location.pathname === '/contact') return
      e.preventDefault()
      setView(v => ({ id: v.id + 1, title: link.textContent.trim() === 'Contact' ? 'Contact us' : 'Start a project' }))
      const d = dialog.current
      d.showModal()
      // Grow from the button that was pressed (its centre for keyboard users).
      const r = link.getBoundingClientRect()
      const x = e.clientX || r.left + r.width / 2
      const y = e.clientY || r.top + r.height / 2
      d.style.transformOrigin = `${x - (innerWidth - d.offsetWidth) / 2}px ${y - (innerHeight - d.offsetHeight) / 2}px`
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [])

  return (
    <dialog ref={dialog} className="popup" aria-labelledby="popup-title" onClick={e => e.target === dialog.current && dialog.current.close()}>
      <div>
        <button type="button" className="theme close" aria-label="Close" onClick={() => dialog.current.close()}>✕</button>
        <h2 id="popup-title">{view.title}</h2>
        {view.id > 0 && <Form key={view.id} services={services} />}
      </div>
    </dialog>
  )
}
