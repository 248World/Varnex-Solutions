import { services, url } from '../lib/site'
export default () => ['', '/about', '/services', '/contact', ...services.map(s => `/services/${s.slug}`)].map(p => ({ url: url + p }))
