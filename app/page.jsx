import Link from 'next/link'
import { existsSync } from 'node:fs'
import { services, steps, testimonials } from '../lib/site'
import Devices from '../components/devices'

export const metadata = { alternates: { canonical: '/' } }

export default function Home() {
  const video = existsSync('public/video/intro.mp4') // checked at build time
  return (<>
    <section className="hero">
      <h1><span>Websites, mobile apps and </span><em>business software.</em></h1>
      <div className="intro">
        <p>Varnex Solutions designs and builds them, and automates the repetitive work around them.</p>
        <div className="actions"><Link className="btn" href="/contact">Start a project</Link><Link className="btn ghost" href="/services">See services</Link></div>
      </div>
    </section>
    <div className="stage">
      {video ? <video src="/video/intro.mp4" poster="/video/poster.jpg" autoPlay muted loop playsInline disablePictureInPicture aria-label="How Varnex designs and builds websites and mobile apps" /> : <Devices />}
    </div>
    <section className="band light"><h2>What we build</h2>
      <ul className="rows">{services.map(s => <li key={s.slug}><Link href={`/services/${s.slug}`}><h3>{s.name}</h3><p>{s.summary}</p><span aria-hidden="true">→</span></Link></li>)}</ul>
    </section>
    <section className="feature"><h2>Built by us: DailyCards</h2>
      <div><p>A technology knowledge platform, live now.</p><a className="btn" href="https://dailycards.varnexsolutions.com">Open DailyCards</a></div>
    </section>
    <section className="band blue"><h2>How we work</h2><ol className="steps">{steps.map((s, i) => <li key={s} style={{ '--i': i }}>{s}</li>)}</ol></section>
    <section className="clients"><h2>What our clients say</h2>
      {testimonials.length ? testimonials.map(t => <figure key={t.name}><blockquote>{t.quote}</blockquote><figcaption>{t.name}, {t.role}</figcaption></figure>)
        : <><p>Client feedback will appear here. Have you worked with us? Tell us how it went.</p><Link className="btn ghost" href="/contact">Share your experience</Link></>}
    </section>
    <section className="band lime marquee">
      <h2 className="sr">Have an idea? Let’s build it.</h2>
      {['', 'back'].map(dir => (
        <div key={dir} className={`track ${dir}`} aria-hidden="true">
          {[0, 1].map(half => <div key={half}>{[0, 1, 2].map(i => <span key={i}>Have an idea? Let’s build it.</span>)}</div>)}
        </div>
      ))}
      <Link className="btn" href="/contact">Start a project</Link>
    </section>
  </>)
}
