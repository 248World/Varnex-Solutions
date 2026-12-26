// Simple illustrations of each service. Example content only.
const art = {
  'ai-automation': ['Can I book a visit?', 'Yes. Which day suits you?', 'Friday morning', 'Booked. Confirmation sent.'],
  'software-development': ['Order|Status', 'New request|Received', 'Invoice|Approved', 'Delivery|Scheduled'],
  'ui-ux-design': ['Research', 'Wireframe', 'Prototype', 'Design system'],
  cybersecurity: ['Sign-in and access', 'Input validation', 'Data protection', 'Dependencies'],
  'digital-transformation': ['Paper form', 'Online form', 'Automatic follow-up', 'Live report'],
}
export default function Visual({ slug }) {
  if (!art[slug]) return null
  return (
    <figure className={`visual v-${slug}`}>
      <ul>{art[slug].map((t, i) => <li key={t} style={{ '--i': i }}>{t.split('|').map(x => <span key={x}>{x}</span>)}</li>)}</ul>
      <figcaption>Illustrative example</figcaption>
    </figure>
  )
}
