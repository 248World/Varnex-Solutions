'use client'
import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

// Fades sections and cards in as they scroll into view.
export default function Motion() {
  const path = usePathname()
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.querySelectorAll('video').forEach(v => v.pause())
      return
    }
    const items = document.querySelectorAll('main section, main .stage, .cards li, .steps li')
    const seen = new IntersectionObserver(entries => entries.forEach(e => {
      if (!e.isIntersecting) return
      e.target.classList.add('shown')
      seen.unobserve(e.target)
    }), { threshold: 0.08 })
    items.forEach((el, i) => {
      el.style.setProperty('--delay', `${el.tagName === 'LI' ? (i % 4) * 90 : 0}ms`)
      el.classList.add('reveal')
      seen.observe(el)
    })
    return () => { seen.disconnect(); items.forEach(el => el.classList.remove('reveal', 'shown')) }
  }, [path])
  return null
}
