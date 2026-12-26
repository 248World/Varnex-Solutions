export const metadata = { title: 'About', alternates: { canonical: '/about' } }
export default function About() {
  return (<><section className="prose"><h1>About Varnex Solutions</h1>
    <p>Varnex Solutions designs, develops and delivers digital products that help businesses, organizations and individuals solve real problems.</p>
    <h2>Vision</h2><p>To become a trusted technology partner, creating innovative digital solutions that empower businesses and communities.</p>
    <h2>Mission</h2><p>To transform ideas into meaningful digital products through software engineering, intelligent automation and exceptional user experiences.</p>
  </section>
    <section className="founder">
      <img src="/founder.jpeg" alt="Varney D. Fahnbulleh, founder of Varnex Solutions" loading="lazy" />
      <div><h2>Meet our founder</h2><h3>Varney D. Fahnbulleh</h3>
        <p>Web and mobile applications engineer. “I build web and mobile applications that solve practical problems. I care about clear interfaces, clean code, and technology that makes everyday tasks easier.”</p>
        <div className="actions">{[['Portfolio', 'https://248world.github.io/Portfolio/'], ['GitHub', 'https://github.com/248World'], ['LinkedIn', 'https://www.linkedin.com/in/varney-d-fahnbulleh-784449281'], ['Email', 'mailto:hello@varnexsolutions.com']].map(([label, href]) => <a key={label} className="btn ghost" href={href} target="_blank" rel="noreferrer">{label}</a>)}</div>
      </div>
    </section></>)
}
