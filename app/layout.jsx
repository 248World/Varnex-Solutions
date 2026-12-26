import '@fontsource/geist-mono/400.css'
import './globals.css'
import Nav from '../components/nav'
import Popup from '../components/popup'
import Magnet from '../components/magnet'
import Motion from '../components/motion'
import { services, url } from '../lib/site'
export const metadata = {
  metadataBase: new URL(url),
  title: { default: 'Varnex Solutions | Software, Web, Mobile and AI', template: '%s | Varnex Solutions' },
  description: 'Varnex Solutions designs and builds websites, mobile apps, business software and workflow automation.',
  openGraph: { siteName: 'Varnex Solutions', type: 'website' },
  applicationName: 'Varnex Solutions',
  twitter: { card: 'summary_large_image' },
}
export const viewport = { themeColor: '#1F1D46' }
const organization = {
  '@context': 'https://schema.org', '@type': 'Organization', name: 'Varnex Solutions', url,
  logo: `${url}/icon-512.png`, slogan: 'Building Digital Solutions. Empowering the Future.',
}
export default function Layout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
    <head><link rel="preconnect" href="https://api.fontshare.com" /><link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,600,700&display=swap" /><script dangerouslySetInnerHTML={{ __html: "try{document.documentElement.dataset.theme=localStorage.getItem('theme')||'dark'}catch(e){}" }} /></head>
    <body>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
      <Nav />
      <Motion />
      <Magnet />
      <Popup services={services.map(s => s.name)} />
      <main className="wrap">{children}</main>
      <footer className="wrap">
        <p>Building Digital Solutions. Empowering the Future.</p>
        <p>© 2026 Varnex Solutions. All Rights Reserved.</p>
        <p><a href="/privacy">Privacy</a></p>
      </footer>
    </body></html>
  )
}
