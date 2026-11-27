import { useEffect, useState } from 'react'
import { profile, skills, certifications, projects, timeline, education, contact } from './data.js'

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))),
      { threshold: 0.12 }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

function useTheme() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem('theme') ||
      (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark')
  )
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('theme', theme)
  }, [theme])
  return [theme, () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))]
}

function Icon({ name }) {
  const p = { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }
  const paths = {
    sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>,
    moon: <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />,
    menu: <path d="M4 6h16M4 12h16M4 18h16" />,
    close: <path d="M6 6l12 12M18 6L6 18" />,
    pin: <><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z" /><circle cx="12" cy="10" r="3" /></>,
    arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
    github: <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3-.3 6.2-1.5 6.2-6.7a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.6s-1.1-.3-3.7 1.4a12.8 12.8 0 0 0-6.6 0C6.9 2.7 5.8 3 5.8 3a4.8 4.8 0 0 0-.1 3.6A5.2 5.2 0 0 0 4.3 10.2c0 5.2 3.2 6.4 6.2 6.7a3.4 3.4 0 0 0-.9 2.6V22" />,
    linkedin: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></>,
    mail: <><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M22 7l-10 6L2 7" /></>,
    phone: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />,
    folder: <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />,
    check: <path d="M20 6L9 17l-5-5" />,
    external: <path d="M7 17L17 7M8 7h9v9" />,
    send: <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />,
    download: <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />,
  }
  return <svg {...p}>{paths[name]}</svg>
}

const NAV = [
  ['About', '#about'],
  ['Skills', '#skills'],
  ['Projects', '#projects'],
  ['Certs', '#certifications'],
  ['Experience', '#experience'],
  ['Contact', '#contact'],
]

function Header() {
  const [theme, toggle] = useTheme()
  const [open, setOpen] = useState(false)
  return (
    <header>
      <div className="wrap nav">
        <a className="logo" href="#top">{profile.firstName}<span>.</span></a>
        <ul className={open ? 'open' : ''}>
          {NAV.map(([label, href]) => (
            <li key={href}><a href={href} onClick={() => setOpen(false)}>{label}</a></li>
          ))}
        </ul>
        <div className="nav-actions">
          <button className="icon-btn" onClick={toggle} aria-label="Toggle theme">
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
          </button>
          <button className="icon-btn menu-btn" onClick={() => setOpen(!open)} aria-label="Menu">
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>
      </div>
    </header>
  )
}

function SocialButtons() {
  const { email, github, linkedin } = contact
  return (
    <>
      {github && <a className="btn" href={github} target="_blank" rel="noreferrer"><Icon name="github" /> GitHub</a>}
      {linkedin && <a className="btn" href={linkedin} target="_blank" rel="noreferrer"><Icon name="linkedin" /> LinkedIn</a>}
      {email && <a className="btn" href={`mailto:${email}`}><Icon name="mail" /> Email</a>}
    </>
  )
}

function CodeCard() {
  return (
    <div className="code-card" aria-hidden="true">
      <div className="code-bar">
        <span className="dot r" /><span className="dot y" /><span className="dot g" />
        <span className="file">arshad.py</span>
        <span className="lang">python</span>
      </div>
      <pre>
<span className="c"># arshad.py</span>{'\n'}
<span className="k">class</span> <span className="t">SecurityAnalyst</span>:{'\n'}
{'    '}name = <span className="s">"Arshad Ahmed"</span>{'\n'}
{'    '}focus = [{'\n'}
{'        '}<span className="s">"Threat detection"</span>,{'\n'}
{'        '}<span className="s">"ML for security"</span>,{'\n'}
{'        '}<span className="s">"SOC engineering"</span>,{'\n'}
{'    '}]{'\n'}
{'    '}tools = [<span className="s">"Splunk"</span>, <span className="s">"Sentinel"</span>,{'\n'}
{'             '}<span className="s">"Wireshark"</span>, <span className="s">"MITRE ATT&CK"</span>]{'\n'}
{'\n'}
{'    '}<span className="k">def</span> <span className="f">goal</span>(self) -&gt; str:{'\n'}
{'        '}<span className="k">return</span> <span className="s">"Build AI for security."</span>
      </pre>
    </div>
  )
}

function Hero() {
  return (
    <div className="wrap hero" id="top">
      <div className="hero-copy">
        <div className="badges">
          <span className="status"><i /> {profile.status}</span>
          <span className="loc"><Icon name="pin" /> {profile.location}</span>
        </div>
        <h1>{profile.firstName}<br />{profile.lastName}</h1>
        <p className="role">{profile.role}</p>
        <p className="headline">{profile.tagline}</p>
        <p className="lead">{profile.intro}</p>
        <div className="actions">
          <a className="btn primary" href="#projects">View projects <Icon name="arrow" /></a>
          <a className="btn" href="#contact">Get in touch</a>
          <SocialButtons />
          {profile.resume && <a className="btn" href={profile.resume} download><Icon name="download" /> Resume</a>}
        </div>
      </div>
      {profile.photo
        ? <div className="photo"><img src={profile.photo} alt={profile.name} /></div>
        : <CodeCard />}
    </div>
  )
}

function Section({ id, label, title, children }) {
  return (
    <section id={id}>
      <div className="wrap reveal">
        <p className="eyebrow">{label}</p>
        <h2>{title}</h2>
        {children}
      </div>
    </section>
  )
}

function About() {
  return (
    <Section id="about" label="// about" title="Background">
      <div className="about">
        <div>{profile.bio.map((p, i) => <p key={i}>{p}</p>)}</div>
      </div>
    </Section>
  )
}

function Skills() {
  return (
    <section id="skills">
      <div className="wrap reveal skills-layout">
        <div>
          <p className="eyebrow">// skills</p>
          <h2>Tools I use</h2>
        </div>
        <div className="skill-rows">
          {skills.map((g) => (
            <div className="skill-row" key={g.group}>
              <h3>{g.group}</h3>
              <div className="chips">{g.items.map((s) => <span key={s}>{s}</span>)}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Certifications() {
  return (
    <Section id="certifications" label="// certifications" title="Credentials">
      <div className="certs">
        {certifications.map((c) => {
          const body = (
            <>
              <strong>{c.title}</strong>
              <span>{c.issuer}</span>
            </>
          )
          return c.link
            ? <a className="cert" key={c.title} href={c.link} target="_blank" rel="noreferrer">{body}</a>
            : <div className="cert" key={c.title}>{body}</div>
        })}
      </div>
    </Section>
  )
}

function ProjectCard({ p, i }) {
  return (
    <article className="project">
      <div className="project-bar">
        <span className="path"><Icon name="folder" />~/projects/{p.slug}</span>
        {p.status && <span className="badge">{p.status}</span>}
      </div>
      <div className="project-grid">
        <div className="project-main">
          <p className="cat"><b>{String(i + 1).padStart(2, '0')}</b>{p.category}</p>
          <h3>{p.title}</h3>
          <p className="desc">{p.description}</p>
          {p.points.length > 0 && (
            <details className="results" open>
              <summary>Key results ({p.points.length})</summary>
              <ul>{p.points.map((x) => <li key={x}><Icon name="check" />{x}</li>)}</ul>
            </details>
          )}
          {p.tech.length > 0 && <div className="chips small">{p.tech.map((t) => <span key={t}>{t}</span>)}</div>}
        </div>
        {(p.metrics.length > 0 || p.link) && (
          <div className="project-side">
            <div className="metrics">
              {p.metrics.map((m) => <div key={m.label}><strong>{m.value}</strong><span>{m.label}</span></div>)}
            </div>
            {p.link && (
              <a className="btn" href={p.link} target="_blank" rel="noreferrer"><Icon name="github" /> Code <Icon name="external" /></a>
            )}
          </div>
        )}
      </div>
    </article>
  )
}

function Projects() {
  return (
    <Section id="projects" label="// projects" title={<>Things I've <span className="grad">built</span></>}>
      <p className="muted section-intro">A few projects I'd start with: research, detection and security tooling.</p>
      <div className="projects">{projects.map((p, i) => <ProjectCard key={p.title} p={p} i={i} />)}</div>
    </Section>
  )
}

function Timeline({ items }) {
  return (
    <ul className="timeline">
      {items.map((t) => (
        <li key={t.title}>
          <div className="when">{t.when}</div>
          <strong>{t.title}</strong>
          <div className="place">{t.place}</div>
          {t.text && <p>{t.text}</p>}
        </li>
      ))}
    </ul>
  )
}

function Experience() {
  return (
    <Section id="experience" label="// experience" title="Where I've worked & studied">
      <div className="two-col">
        <div><h3 className="sub">Experience</h3><Timeline items={timeline} /></div>
        <div><h3 className="sub">Education</h3><Timeline items={education} /></div>
      </div>
    </Section>
  )
}

function Contact() {
  const [form, setForm] = useState({ name: '', subject: '', message: '' })
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })
  const strip = (u) => u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')
  const rows = [
    contact.email && ['mail', 'Email', contact.email, `mailto:${contact.email}`],
    contact.phone && ['phone', 'Phone', contact.phone, `tel:${contact.phone}`],
    contact.linkedin && ['linkedin', 'LinkedIn', strip(contact.linkedin), contact.linkedin],
    contact.github && ['github', 'GitHub', strip(contact.github), contact.github],
  ].filter(Boolean)

  const submit = (e) => {
    e.preventDefault()
    if (!contact.email) return
    const body = `${form.message}\n\n— ${form.name}`
    window.location.href =
      `mailto:${contact.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <section id="contact">
      <div className="wrap contact-layout reveal">
        <div>
          <p className="eyebrow">// contact</p>
          <h2>Get in touch</h2>
          <p className="muted intro">Questions about a project, or a role you think I'd be a fit for? Send a message and I'll reply.</p>
          <ul className="contact-rows">
            {rows.map(([icon, label, value, href]) => (
              <li key={label}>
                <Icon name={icon} /><span className="k">{label}</span>
                <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">{value}</a>
              </li>
            ))}
          </ul>
          {rows.length === 0 && <p className="muted">Contact details coming soon.</p>}
        </div>
        <form className="contact-form" onSubmit={submit}>
          <label>Name<input required value={form.name} onChange={set('name')} /></label>
          <label>Subject<input required value={form.subject} onChange={set('subject')} /></label>
          <label>Message<textarea required rows="5" value={form.message} onChange={set('message')} /></label>
          <button className="btn primary" type="submit" disabled={!contact.email}>
            <Icon name="send" /> Open in email app
          </button>
          <p className="muted note">
            {contact.email ? 'This opens your email app with the message filled in.' : 'Email address not set yet.'}
          </p>
        </form>
      </div>
    </section>
  )
}

export default function App() {
  useReveal()
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Certifications />
        <Experience />
        <Contact />
      </main>
      <footer>© {new Date().getFullYear()} {profile.name}</footer>
    </>
  )
}
