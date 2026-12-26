'use client'
import { useEffect } from 'react'

// Buttons lean toward a mouse pointer. Off for touch and reduced motion.
export default function Magnet() {
  useEffect(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return
    let held = null
    const release = () => { if (held) held.style.translate = ''; held = null }
    const move = e => {
      const button = e.target.closest?.('.btn, .theme, .burger')
      if (button !== held) release()
      if (!button || button.disabled) return
      const r = button.getBoundingClientRect()
      const pull = d => Math.max(-6, Math.min(6, d * 0.2))
      button.style.translate = `${pull(e.clientX - r.left - r.width / 2)}px ${pull(e.clientY - r.top - r.height / 2)}px`
      held = button
    }
    document.addEventListener('pointermove', move)
    document.documentElement.addEventListener('pointerleave', release)
    return () => {
      release()
      document.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', release)
    }
  }, [])
  return null
}
