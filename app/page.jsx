import Link from 'next/link'
import { services, steps } from '../lib/site'
import Devices from '../components/devices'
export default function Home() {
  return (<>
    <section className="hero">
      <div>
      <h1>Engineering the future of digital innovation.</h1>
      <p>We design and build intelligent software, modern digital experiences and AI-powered solutions that help businesses move forward.</p>
      <div className="actions"><Link className="btn" href="/contact">Start a project</Link><Link className="btn ghost" href="/services">Explore our services</Link></div>
      </div>
      <Devices />
    </section>
    <section><h2>What we build</h2>
      <ul className="list">{services.map(s => <li key={s.slug}><Link href={`/services/${s.slug}`}><h3>{s.name}</h3><p>{s.summary}</p></Link></li>)}</ul>
    </section>
    <section><h2>Featured project</h2>
      <div className="panel"><h3>DailyCards</h3><p>A technology knowledge platform by Varnex Solutions.</p><a className="btn ghost" href="https://dailycards.varnexsolutions.com">Open DailyCards</a></div>
    </section>
    <section><h2>How we work</h2><ol className="steps">{steps.map(s => <li key={s}>{s}</li>)}</ol></section>
    <section className="panel"><h2>Have an idea? Let’s build it.</h2><Link className="btn" href="/contact">Start a project</Link></section>
  </>)
}
