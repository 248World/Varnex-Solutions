import '@fontsource-variable/manrope'
import './globals.css'
import Link from 'next/link'
import { url, services } from '../lib/site'
import Yenrav from '../components/yenrav'
export const metadata = {
  metadataBase: new URL(url),
  title: { default: 'Varnex Solutions | Software, Web, Mobile and AI', template: '%s | Varnex Solutions' },
  description: 'Varnex Solutions designs and builds web, mobile, automation and custom software.',
  openGraph: { siteName: 'Varnex Solutions', type: 'website' },
}
const nav = [['/', 'Home'], ['/about', 'About'], ['/services', 'Services'], ['/contact', 'Contact']]
export default function Layout({ children }) {
  return (
    <html lang="en"><body>
      <header className="wrap bar">
        <Link href="/" className="logo">Varnex<span>Solutions</span></Link>
        <nav aria-label="Main">{nav.map(([h, l]) => <Link key={h} href={h}>{l}</Link>)}</nav>
      </header>
      <main className="wrap">{children}</main>
      <footer className="wrap">
        <p>Building Digital Solutions. Empowering the Future.</p>
        <p>© 2026 Varnex Solutions. All Rights Reserved.</p>
        <p><a href="/privacy">Privacy</a></p>
      </footer>
      <Yenrav services={services.map(s => s.name)} />
    </body></html>
  )
}
