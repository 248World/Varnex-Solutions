import Link from 'next/link'
import { existsSync } from 'node:fs'
import { services, steps } from '../lib/site'
import Devices from '../components/devices'

export const metadata = { alternates: { canonical: '/' } }

export default function Home() {
  const video = existsSync('public/video/intro.mp4') // checked at build time
  return (<>
    <section className="hero">
      <h1>Engineering the future of <em>digital innovation.</em></h1>
      <div className="intro">
        <p>We design and build intelligent software, modern digital experiences and AI-powered solutions that help businesses move forward.</p>
        <div className="actions"><Link className="btn" href="/contact">Start a project</Link><Link className="btn ghost" href="/services">Explore our services</Link></div>
      </div>
    </section>
    <div className="stage">
      {video ? <video src="/video/intro.mp4" poster="/video/poster.jpg" autoPlay muted loop playsInline disablePictureInPicture aria-label="How Varnex designs and builds websites and mobile apps" /> : <Devices />}
    </div>
    <section className="band light"><h2>What we build</h2>
      <ul className="cards">{services.map(s => <li key={s.slug}><Link href={`/services/${s.slug}`}><h3>{s.name}</h3><p>{s.summary}</p><span>Learn more →</span></Link></li>)}</ul>
    </section>
    <section className="feature"><h2>Featured project</h2>
      <div><h3>DailyCards</h3><p>A technology knowledge platform by Varnex Solutions.</p><a className="btn" href="https://dailycards.varnexsolutions.com">Open DailyCards</a></div>
    </section>
    <section className="band blue"><h2>How we work</h2><ol className="steps">{steps.map(s => <li key={s}>{s}</li>)}</ol></section>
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
