import { url } from '../lib/site'
export default () => ({ rules: { userAgent: '*', allow: '/' }, sitemap: `${url}/sitemap.xml` })
