'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

const links = [['/', 'Home'], ['/about', 'About'], ['/services', 'Services'], ['/contact', 'Contact']]

export default function Nav() {
  const path = usePathname()
  const [open, setOpen] = useState(false)
  useEffect(() => setOpen(false), [path])

  function toggleTheme() {
    const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light'
    document.documentElement.dataset.theme = next
    try { localStorage.setItem('theme', next) } catch {}
  }

  return (
    <header className="wrap bar" onKeyDown={e => e.key === 'Escape' && setOpen(false)}>
      <Link href="/" className="logo">Varnex<span>Solutions</span></Link>
      <div className="tools">
        <button className="theme" onClick={toggleTheme} aria-label="Switch between light and dark mode">◐</button>
        <button className="burger" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu">{open ? 'Close' : 'Menu'}</button>
      </div>
      <nav id="menu" aria-label="Main" className={open ? 'open' : ''}>
        {links.map(([href, label]) => <Link key={href} href={href} onClick={() => setOpen(false)} aria-current={path === href ? 'page' : undefined}>{label}</Link>)}
      </nav>
    </header>
  )
}
