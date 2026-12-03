import { useEffect, useState } from 'react'
import { PROJECTS, TIERS, SKILLS, EXPERIENCE, ROLES, GITHUB_USER } from './data.js'
import { useReveal, useTyped, useCount } from './hooks.js'
import generated from './projects.generated.json'
import overrides from './overrides.json'

const GH = `https://github.com/${GITHUB_USER}`
const COLS = ['#ff4d8d', '#ffb800', '#00e0b8', '#00b7ff', '#6a5cff']
const NAV = ['home', 'skills', 'projects', 'experience', 'contact']

const Rv = ({ className = '', children, ...p }) => {
  const ref = useReveal()
  return <div ref={ref} className={`rv ${className}`} {...p}>{children}</div>
}

function Nav() {
  const [on, setOn] = useState('home')
  useEffect(() => {
    const so = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setOn(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    NAV.forEach(id => { const el = document.getElementById(id); el && so.observe(el) })
    return () => so.disconnect()
  }, [])
  return <nav>{NAV.map(id => <a key={id} href={`#${id}`} className={on === id ? 'on' : ''}>{id[0].toUpperCase() + id.slice(1)}</a>)}</nav>
}

const Stat = ({ n, s = '', label }) => <div className="stat"><b className="grad">{useCount(n)}{s}</b><span>{label}</span></div>

function Hero() {
  const typed = useTyped(ROLES)
  return (
    <section className="hero" id="home">
      <div className="tag"><span className="dot" /> Open to new opportunities</div>
      <h1>Hi, I'm <span className="grad">Mudassir Abbas</span></h1>
      <div className="role">I build <b>{typed}</b><span className="caret" /></div>
      <p className="lead">Full-stack, mobile and AI engineer from Islamabad. I ship production React Native apps, the Next.js and NestJS platforms behind them, and AI features like streaming chatbots and RAG search that earn their place in the product.</p>
      <div className="btns">
        <a className="btn pri" href="#projects">View my work &rarr;</a>
        <a className="btn" href={GH} target="_blank" rel="noreferrer">GitHub &#8599;</a>
        <a className="btn" href="#contact">Get in touch</a>
      </div>
      <div className="stats">
        <Stat n={4} s="+" label="Years of experience" />
        <Stat n={3} label="Roles, one stack from mobile to AI" />
        <Stat n={2} label="Platforms: Android & iOS" />
        <Stat n={5} s="+" label="AI features shipped" />
      </div>
    </section>
  )
}

function Marquee() {
  const all = [...new Set(SKILLS.flatMap(s => s[2]))]
  const row = suffix => all.map((x, i) => <span className="chip" key={x + suffix}><i style={{ color: COLS[i % 5] }}>●</i>{x}</span>)
  return <Rv className="marq"><div className="track">{row('a')}{row('b')}</div></Rv>
}

function Skills() {
  return (
    <section id="skills">
      <Rv className="sh"><small>Toolbox</small><h2>Skills that cover the <span className="grad">whole stack</span></h2></Rv>
      <div className="skills">
        {SKILLS.map(([h, c, l]) => <Rv className="sk" key={h} style={{ '--a': `var(${c})` }}><h3>{h}</h3><p>{l.map(x => <span key={x}>{x}</span>)}</p></Rv>)}
      </div>
    </section>
  )
}

function Card({ p }) {
  const [style, setStyle] = useState({})
  const move = e => {
    const r = e.currentTarget.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top
    setStyle({ '--mx': x + 'px', '--my': y + 'px', transform: `perspective(800px) rotateX(${(.5 - y / r.height) * 8}deg) rotateY(${(x / r.width - .5) * 8}deg) translateY(-4px)` })
  }
  return (
    <article className="card in" style={{ '--a': p.a, ...style }} onMouseMove={move} onMouseLeave={() => setStyle({})}>
      <div className="ico">{p.ic}</div><div className="kind">{p.tier === 1 ? '★ Flagship · ' : ''}{p.k}{p.private ? ' · Private' : ''}</div><h3>{p.t}</h3><p>{p.d}</p>
      <div className="tags">{p.s.map(x => <span key={x}>{x}</span>)}</div>
      {p.parts && <div className="repo-meta">
        {p.updated && <span>Updated {p.updated}</span>}
        {p.parts.filter(x => x.url).map(x => <a key={x.repo} className="more" style={{ margin: 0 }} href={x.url} target="_blank" rel="noreferrer">{x.role === 'Repo' ? 'GitHub' : x.role} &#8599;</a>)}
      </div>}
    </article>
  )
}

const GH_PROJECTS = generated.map((g, i) => {
  const o = overrides[g.name.toLowerCase()] || overrides[g.id] || {}
  return {
    t: o.name || g.name, k: o.k || 'Web', ic: o.ic || '📦', a: COLS[(i + 2) % 5],
    d: o.d || g.description || `${g.languages[0] || 'Code'} project.`,
    s: (o.tech || (g.tech.length ? g.tech : g.languages)).slice(0, 6),
    parts: g.parts, private: g.private,
    pushed: g.pushedAt,
    updated: new Date(g.pushedAt).toLocaleDateString('en', { month: 'short', year: 'numeric' })
  }
})

function Projects() {
  const [f, setF] = useState('All')
  const all = [...PROJECTS, ...GH_PROJECTS]
    .map((p, i) => ({ ...p, tier: TIERS[p.t.toLowerCase()] ?? 3, order: i }))
    .sort((a, b) => a.tier - b.tier || (b.pushed || '').localeCompare(a.pushed || '') || a.order - b.order)
  const kinds = ['All', ...new Set(all.map(p => p.k))]
  const list = all.filter(p => f === 'All' || p.k === f)
  return (
    <section id="projects">
      <Rv className="sh"><small>Selected work</small><h2>Projects I've <span className="grad">built &amp; shipped</span></h2></Rv>
      <Rv className="filters">{kinds.map(k => <button key={k} className={`f ${f === k ? 'on' : ''}`} onClick={() => setF(k)}>{k}</button>)}</Rv>
      <div className="pgrid">{list.map(p => <Card key={p.t + p.k} p={p} />)}</div>
      <Rv className="note">Projects are synced from <a href={GH}>my GitHub</a>, with frontend and backend repos grouped into one project. Private repositories are shown without source links.</Rv>
    </section>
  )
}

const Experience = () => (
  <section id="experience">
    <Rv className="sh"><small>Journey</small><h2>Where I've <span className="grad">worked</span></h2></Rv>
    <div className="tl">
      {EXPERIENCE.map(e => <Rv className="tli" key={e.title} style={{ '--a': `var(${e.a})` }}><time>{e.time}</time><h3>{e.title}</h3><em>{e.org}</em><p>{e.d}</p></Rv>)}
    </div>
  </section>
)

const Contact = () => (
  <section className="contact" id="contact">
    <Rv>
      <h2>Let's build <span className="grad">something great</span></h2>
      <p>Have a mobile app, web platform or AI feature in mind? I'd love to hear about it.</p>
      <div className="btns" style={{ justifyContent: 'center' }}>
        <a className="btn pri" href="mailto:mudassirabbas10@outlook.com">Email me</a>
        <a className="btn" href={GH} target="_blank" rel="noreferrer">GitHub &#8599;</a>
      </div>
      <p style={{ marginTop: 22, fontSize: 14 }}>mudassirabbas10@outlook.com · +92 313 6012879 · Islamabad, Pakistan</p>
    </Rv>
  </section>
)

export default function App() {
  return (<>
    <div className="bg"><div className="blob b1" /><div className="blob b2" /><div className="blob b3" /><div className="grid" /></div>
    <Nav /><Hero /><Marquee /><Skills /><Projects /><Experience /><Contact />
    <footer>&copy; {new Date().getFullYear()} Mudassir Abbas. Built with care.</footer>
  </>)
}
