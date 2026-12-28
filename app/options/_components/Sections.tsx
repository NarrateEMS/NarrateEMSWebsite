import Link from "next/link"
import { Wordmark } from "@/components/wordmark"
import { ContactForm, DemoButton } from "@/app/redesign/Forms"
import { CALENDLY_URL, STORE_URL, contact, faqs, founder, hero, links, mobile, photoCredits, photos, security, squad, testimonial, workflow } from "@/app/redesign/content"

export function SiteNav({ label }: { label: string }) {
  return <header className="os-nav os-wrap">
    <Wordmark href="/" size="sm" />
    <span className="os-edition os-meta">{label}</span>
    <nav aria-label="On this page">
      <a href="#workflow">How it works</a><a href="#pricing">Pricing</a><a href="#security">Security</a><Link href={links.login}>Log in</Link>
    </nav>
  </header>
}

export function InstallLink() {
  return <a className="os-button" href={STORE_URL} target="_blank" rel="noopener noreferrer">Install Chrome extension <span aria-hidden>↗</span></a>
}

export function DemoActions() {
  return <div className="os-actions"><InstallLink /><DemoButton /></div>
}

export function Photo({ name, caption, eager = false }: { name: keyof typeof photos; caption?: string; eager?: boolean }) {
  const photo = photos[name]
  return <figure className={`os-photo os-photo-${name}`}>
    <img src={photo.src} alt={photo.alt} loading={eager ? "eager" : "lazy"} />
    {caption && <figcaption className="os-meta">{caption}</figcaption>}
  </figure>
}

export function Testimonial() {
  return <figure className="os-quote">
    <p className="os-meta">From the field</p>
    <blockquote>“{testimonial.quote}”</blockquote>
    <figcaption><strong>{testimonial.name}</strong><br />{testimonial.location}</figcaption>
  </figure>
}

export function Founder({ photo }: { photo?: keyof typeof photos }) {
  return <section className="os-founder">
    <div><p className="os-meta">The founders / New Jersey</p><h2>{founder.title}</h2><p>{founder.body}</p><p className="os-meta">{founder.experience}</p></div>
    {photo && <Photo name={photo} />}
  </section>
}

export function Workflow() {
  return <section className="os-section os-workflow" id="workflow">
    <div className="os-section-head"><p className="os-meta">After the call</p><h2>From narration to a signed chart.</h2></div>
    <ol>{workflow.map(([title, description], i) => <li key={title}>
      <span aria-hidden className="os-meta">0{i + 1}</span><div><h3>{title}</h3><p>{description}</p></div>
    </li>)}</ol>
  </section>
}

export function Anywhere() {
  return <section className="os-anywhere">
    <div><p className="os-meta">Phone → Laptop</p><h2>{mobile.title}</h2><p>{mobile.body}</p></div>
    <div><ul>{mobile.steps.map(step => <li key={step}>{step}</li>)}</ul>
      <Link className="os-text-link" href={links.dictate}>Open mobile dictation →</Link></div>
  </section>
}

export function Squads() {
  return <section id="squads" className="os-section os-squads">
    <div className="os-section-head"><p className="os-meta">For squad leaders</p><h2>{squad.title}</h2><p>{squad.body}</p>
      <a className="os-text-link" href={CALENDLY_URL}>Book a squad demo ↗</a></div>
    <dl>{squad.facts.map(([title, body]) => <div key={title}><dt>{title}</dt><dd>{body}</dd></div>)}</dl>
  </section>
}

export function TrustBar() {
  return <ul className="os-trust" aria-label="Security at a glance">
    {security.points.map(([title]) => <li key={title}><span aria-hidden>✓</span> {title}</li>)}
  </ul>
}

export function Security({ photo = false }: { photo?: boolean }) {
  return <section id="security" className="os-section os-security">
    <div className="os-section-head"><p className="os-meta">Confidentiality</p><h2>{security.title}</h2><p>{security.intro}</p></div>
    <div className="os-security-points">{security.points.map(([title, body]) => <div key={title}><h3>{title}</h3><p>{body}</p></div>)}</div>
    {photo && <Photo name="detail" />}
    <a className="os-text-link" href={`${links.contact}?subject=Security%20questions`}>Security questions? Email a medic ↗</a>
  </section>
}

export function Questions() {
  return <section id="faq" className="os-section os-faq">
    <div className="os-section-head"><p className="os-meta">Questions from the field</p><h2>FAQs</h2><p>Not here? <a href={links.contact}>Email us.</a> A medic writes back.</p></div>
    <div>{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
  </section>
}

export function Contact() {
  return <section id="contact" className="os-section os-contact">
    <div className="os-section-head"><p className="os-meta">Talk to a medic</p><h2>{contact.title}</h2><p>{contact.body}</p>
      <div className="os-actions"><InstallLink /><a className="os-text-link" href={CALENDLY_URL}>Book a demo ↗</a></div>
      <a className="os-text-link" href={links.contact}>narrateems@gmail.com</a>
    </div>
    <ContactForm />
  </section>
}

export function SiteFooter() {
  return <footer className="os-footer os-wrap">
    <div><Wordmark href="/" size="md" /><p>{hero.signoff}</p></div>
    <nav aria-label="Footer">{links.legal.map(([href, text]) => <Link href={href} key={href}>{text}</Link>)}<a href={links.contact}>Contact</a></nav>
    <small>{photoCredits}</small><small>© 2026 NarrateEMS</small>
  </footer>
}
