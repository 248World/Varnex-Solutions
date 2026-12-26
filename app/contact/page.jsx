import Form from './form'
import { services } from '../../lib/site'
export const metadata = { title: 'Contact', alternates: { canonical: '/contact' } }
export default function Contact() {
  return (<section className="prose"><h1>Start a project</h1><p>Tell us what you need to build, or email <a href="mailto:hello@varnexsolutions.com"><em>hello@varnexsolutions.com</em></a>.</p><Form services={services.map(s => s.name)} /></section>)
}
