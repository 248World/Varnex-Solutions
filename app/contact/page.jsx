import Form from './form'
import { services } from '../../lib/site'
export const metadata = { title: 'Contact', alternates: { canonical: '/contact' } }
export default function Contact() {
  return (<section className="prose"><h1>Start a project</h1><p>Tell us what you need to build.</p><Form services={services.map(s => s.name)} /></section>)
}
