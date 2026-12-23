import Link from 'next/link'
import { notFound } from 'next/navigation'
import Devices from '../../../components/devices'
import { services } from '../../../lib/site'
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }))
const find = async params => { const { slug } = await params; return services.find(s => s.slug === slug) }
export async function generateMetadata({ params }) {
  const s = await find(params)
  return s ? { title: s.name, description: s.summary, alternates: { canonical: `/services/${s.slug}` } } : {}
}
export default async function Service({ params }) {
  const s = await find(params)
  if (!s) notFound()
  return (<section className="prose"><h1>{s.name}</h1><p>{s.summary}</p>{s.slug === 'web-development' && <Devices only="desk" />}{s.slug === 'mobile-development' && <Devices only="phone" />}<Link className="btn" href="/contact">Request this service</Link></section>)
}
