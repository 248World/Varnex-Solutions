import Link from 'next/link'
import { notFound } from 'next/navigation'
import Devices from '../../../components/devices'
import Visual from '../../../components/visual'
import { services, details, about } from '../../../lib/site'
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }))
const find = async params => { const { slug } = await params; return services.find(s => s.slug === slug) }
export async function generateMetadata({ params }) {
  const s = await find(params)
  return s ? { title: s.name, description: s.summary, alternates: { canonical: `/services/${s.slug}` } } : {}
}
export default async function Service({ params }) {
  const s = await find(params)
  if (!s) notFound()
  return (<section className="prose"><h1>{s.name}</h1><p>{s.summary}</p><p>{about[s.slug]}</p><Visual slug={s.slug} /><h2>When it helps</h2><p>{details[s.slug].when}</p><h2>What you get</h2><ul>{details[s.slug].get.map(x => <li key={x}>{x}</li>)}</ul>{s.slug === 'web-development' && <Devices only="desk" />}{s.slug === 'mobile-development' && <Devices only="phone" />}<Link className="btn" href="/contact">Request this service</Link></section>)
}
