'use client'
import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

const TARGETS = 'main h2, main .prose h1, main section p, main section .btn, main .rows li, main .prose li, main .stage, main .devices, main .visual, main .founder img'
const STILL = '(prefers-reduced-motion: reduce)'

// Content is visible by default; reveal classes are added only when motion is allowed.
export default function Motion() {
  const path = usePathname()
  useEffect(() => {
    // Skeleton over the animation until its first frame is ready.
    const video = document.querySelector('.stage video')
    if (video && video.readyState < 2) {
      const stage = video.parentElement
      stage.classList.add('skeleton')
      const ready = () => stage.classList.add('ready')
      video.addEventListener('loadeddata', ready, { once: true })
      video.addEventListener('error', ready, { once: true })
      setTimeout(ready, 4000)
    }
    if (matchMedia(STILL).matches) {
      document.querySelectorAll('video').forEach(v => v.pause())
      return
    }
    const items = [...document.querySelectorAll(TARGETS)].filter(el => !el.closest('.hero, .marquee, form') && !el.parentElement.closest('li'))
    const seen = new IntersectionObserver(entries => {
      entries.filter(e => e.isIntersecting).forEach((e, i) => {
        e.target.style.transitionDelay = `${Math.min(i, 5) * 80}ms`
        e.target.classList.add('shown')
        seen.unobserve(e.target)
      })
    }, { rootMargin: '0px 0px -8% 0px' })
    const done = e => {
      if (e.target.classList?.contains('shown') && e.propertyName === 'opacity') {
        e.target.classList.remove('reveal', 'shown')
        e.target.style.transitionDelay = ''
      }
    }
    items.forEach(el => {
      el.classList.add('reveal')
      seen.observe(el)
    })
    document.addEventListener('transitionend', done)
    // The workflow draws once, when it scrolls into view.
    const flow = document.querySelector('main .steps')
    const play = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      flow.classList.replace('wait', 'play')
      play.disconnect()
    }, { threshold: 0.35 })
    if (flow) {
      flow.classList.add('wait')
      play.observe(flow)
    }
    return () => {
      seen.disconnect()
      play.disconnect()
      flow?.classList.remove('wait', 'play')
      document.removeEventListener('transitionend', done)
      items.forEach(el => el.classList.remove('reveal', 'shown'))
    }
  }, [path])
  return null
}
