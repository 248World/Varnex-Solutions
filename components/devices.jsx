'use client'
import { useEffect, useRef, useState } from 'react'

// Shows the live home page at a fixed design width, scaled to the device and scrolling.
function Screen({ width }) {
  const box = useRef(null)
  const frame = useRef(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let timer
    // The frame may have loaded before React attached onLoad.
    const doc = frame.current.contentDocument
    if (doc?.readyState === 'complete' && doc.body?.childElementCount) setReady(true)
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const tick = () => {
      const win = frame.current?.contentWindow
      const root = win?.document.documentElement
      if (!root || still) return
      const max = root.scrollHeight - win.innerHeight
      if (max > 0) win.scrollTo({ top: win.scrollY >= max - 2 ? 0 : win.scrollY + 2, behavior: 'instant' })
    }
    const fit = () => {
      const { clientWidth: w, clientHeight: h } = box.current
      const scale = w / width
      Object.assign(frame.current.style, { width: `${width}px`, height: `${h / scale}px`, transform: `scale(${scale})` })
    }
    const size = new ResizeObserver(fit)
    size.observe(box.current)
    timer = setInterval(tick, 33)
    return () => { clearInterval(timer); size.disconnect() }
  }, [width])

  return (
    <div className={`screen skeleton${ready ? ' ready' : ''}`} ref={box}>
      <iframe ref={frame} onLoad={() => setReady(true)} src="/" title="Preview of the Varnex Solutions website" tabIndex={-1} loading="lazy" />
    </div>
  )
}

export default function Devices({ only }) {
  return (
    <div className={`devices ${only ? `only-${only}` : ''}`} aria-hidden="true">
      {only !== 'phone' && <div className="laptop"><div className="lid"><Screen width={1100} /></div><div className="base" /></div>}
      {only !== 'desk' && <div className="phone"><Screen width={390} /></div>}
    </div>
  )
}
