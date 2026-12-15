import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import PageHero from '../components/PageHero/PageHero.jsx'
import Reveal from '../components/Reveal/Reveal.jsx'
import Portrait from '../components/Portrait.jsx'
import { profile } from '../data/profile.js'
import { person } from '../data/portfolio.js'
import { services } from '../data/services.js'

const steps = [
  ['01', 'You write', 'Tell the studio about the piece and where the images will be used.'],
  ['02', 'A clear quote', 'Scope, timing and price — agreed before any work begins.'],
  ['03', 'First look', 'A lit frame to approve the direction, usually within days.'],
]

function Contact() {
  const [params] = useSearchParams()
  const preset = services.find((service) => service.id === params.get('service'))?.title ?? ''
  const [form, setForm] = useState({ name: '', email: '', service: preset, pieces: '', message: '' })
  const [sent, setSent] = useState(false)
  const update = (event) => setForm((state) => ({ ...state, [event.target.name]: event.target.value }))

  // No server: the form composes an email in the visitor's own mail app.
  const submit = (event) => {
    event.preventDefault()
    const subject = `Rendering enquiry${form.service ? ` — ${form.service}` : ''} — ${form.name}`
    const body = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Service: ${form.service || 'Not sure yet'}`,
      `Number of pieces: ${form.pieces || 'Not specified'}`,
      '',
      form.message,
    ].join('\n')
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <>
      <PageHero
        crumb="Contact"
        eyebrow="VI · Enquiries"
        title={<>Begin a <em>commission.</em></>}
        lede="One ring or an entire collection — send the brief, a file or just a question. Every enquiry is answered personally."
        image="/assets/renderings/keepsake.jpg"
        position="50% 60%"
      />

      <section className="section">
        <div className="container contact-grid">
          <Reveal className="contact-card">
            <div className="contact-person">
              <Portrait className="portrait-small" />
              <div>
                <p className="eyebrow">Your contact</p>
                <h2>{person.name}</h2>
                <p>{person.role}</p>
              </div>
            </div>

            <dl className="contact-list">
              <div>
                <dt>Email</dt>
                <dd><a href={`mailto:${profile.email}`}>{profile.email}</a></dd>
              </div>
              <div>
                <dt>Studio</dt>
                <dd>{profile.name} · {profile.location}</dd>
              </div>
              <div>
                <dt>Response</dt>
                <dd>{profile.hours}</dd>
              </div>
              {profile.socials.length > 0 && (
                <div>
                  <dt>Follow</dt>
                  <dd className="contact-socials">
                    {profile.socials.map((social) => (
                      <a href={social.href} key={social.href} target="_blank" rel="noreferrer">{social.label}</a>
                    ))}
                  </dd>
                </div>
              )}
            </dl>

            <ol className="contact-steps">
              {steps.map(([number, title, text]) => (
                <li key={number}>
                  <span>{number}</span>
                  <div><strong>{title}</strong><p>{text}</p></div>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal as="form" className="contact-form" onSubmit={submit} delay={60}>
            <p className="eyebrow">Enquiry form</p>
            <h2 className="display display-sm">Tell the studio <em>about your piece.</em></h2>

            <div className="field-row">
              <label className="field">
                <span>Your name</span>
                <input name="name" value={form.name} onChange={update} required autoComplete="name" placeholder="Full name" />
              </label>
              <label className="field">
                <span>Email</span>
                <input type="email" name="email" value={form.email} onChange={update} required autoComplete="email" placeholder="you@brand.com" />
              </label>
            </div>
            <div className="field-row">
              <label className="field">
                <span>Service</span>
                <select name="service" value={form.service} onChange={update}>
                  <option value="">Not sure yet</option>
                  {services.map((service) => <option key={service.id}>{service.title}</option>)}
                </select>
              </label>
              <label className="field">
                <span>Number of pieces</span>
                <input name="pieces" value={form.pieces} onChange={update} inputMode="numeric" placeholder="e.g. 12" />
              </label>
            </div>
            <label className="field">
              <span>About the project</span>
              <textarea name="message" value={form.message} onChange={update} required rows={6} placeholder="The piece, metal and stones, where the images will be used, your deadline…" />
            </label>

            <div className="contact-form-foot">
              <button className="btn btn-gold" type="submit">Send enquiry</button>
              <p role="status">
                {sent
                  ? 'Your email app should now be open with the enquiry ready to send.'
                  : 'Opens your email app with the enquiry filled in — nothing is stored on this site.'}
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}

export default Contact
