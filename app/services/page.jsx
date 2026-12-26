import Link from 'next/link'
import { services, tools } from '../../lib/site'
export const metadata = { title: 'Services', alternates: { canonical: '/services' } }
export default function Services() {
  return (<>
    <section><h1>Services</h1>
      <ul className="rows">{services.map(s => <li key={s.slug}><Link href={`/services/${s.slug}`}><h3>{s.name}</h3><p>{s.summary}</p><span aria-hidden="true">→</span></Link></li>)}</ul>
    </section>
    <section><h2>Tools we work with</h2>
      {Object.entries(tools).map(([group, list]) => (
        <div key={group} className="toolgroup"><h3>{group}</h3>
          <ul>{list.map(t => <li key={t.name}>{t.file && <img src={t.file} alt="" width="28" height="28" />}{t.name}</li>)}</ul>
        </div>
      ))}
    </section>
  </>)
}
