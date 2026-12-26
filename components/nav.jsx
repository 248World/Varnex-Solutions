'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

const links = [['/', 'Home'], ['/about', 'About'], ['/services', 'Services'], ['/contact', 'Contact']]

export default function Nav() {
  const path = usePathname()
  const [open, setOpen] = useState(false)
  const nav = useRef(null)
  const pill = useRef(null)

  // Moves the pill behind a link; with no link it returns to the current page.
  function glide(link) {
    const target = link || nav.current.querySelector('[aria-current]')
    const s = pill.current.style
    s.opacity = target && target.offsetWidth ? 1 : 0
    if (target) Object.assign(s, { width: `${target.offsetWidth}px`, height: `${target.offsetHeight}px`, transform: `translate(${target.offsetLeft}px, ${target.offsetTop}px)` })
  }

  useEffect(() => {
    glide()
    const size = new ResizeObserver(() => glide())
    size.observe(nav.current)
    document.fonts.ready.then(() => nav.current && glide())
    return () => size.disconnect()
  }, [path, open])

  function toggleTheme() {
    const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light'
    document.documentElement.dataset.theme = next
    try { localStorage.setItem('theme', next) } catch {}
  }

  return (
    <header className="wrap bar" onKeyDown={e => e.key === 'Escape' && setOpen(false)}>
      <Link href="/" className="logo" aria-label="Varnex Solutions, home">
        <img className="on-dark" src="/logo-dark.svg" alt="" /><img className="on-light" src="/logo-light.svg" alt="" />
      </Link>
      <div className="tools">
        <button className="theme" onClick={toggleTheme} aria-label="Switch between light and dark mode">◐</button>
        <button className="burger" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu" aria-label={open ? 'Close menu' : 'Open menu'}><i /><i /><i /></button>
      </div>
      <nav id="menu" ref={nav} aria-label="Main" className={open ? 'open' : ''}>
        <span ref={pill} className="pill" aria-hidden="true" />
        {links.map(([href, label]) => (
          <Link key={href} href={href} aria-current={path === href ? 'page' : undefined}
            onClick={e => { if (!e.defaultPrevented) glide(e.currentTarget); setTimeout(() => setOpen(false), 250) }}>{label}</Link>
        ))}
      </nav>
    </header>
  )
}
