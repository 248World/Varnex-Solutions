import Link from 'next/link'
import { services } from '../../lib/site'
export const metadata = { title: 'Services', alternates: { canonical: '/services' } }
export default function Services() {
  return (<section><h1>Services</h1><ul className="list">{services.map(s => <li key={s.slug}><Link href={`/services/${s.slug}`}><h2>{s.name}</h2><p>{s.summary}</p></Link></li>)}</ul></section>)
}
