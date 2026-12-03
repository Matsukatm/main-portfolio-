import { useEffect, useState } from 'react'
import { Download, Github, Mail, Phone, MapPin, ArrowUp, Menu, X, ArrowUpRight } from 'lucide-react'
import { summary, competencies, roles, projects, skills, education, certs } from './data/content'

const CV = '/assets/Thomas-Matsuka-Olubuyi-CV.pdf'
const links = ['about', 'experience', 'projects', 'skills', 'education', 'contact']
const GH = 'https://github.com/Matsukatm'
const cap = (s: string) => s[0].toUpperCase() + s.slice(1)

export default function App() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('about')
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    links.forEach(id => { const el = document.getElementById(id); if (el) io.observe(el) })
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', esc)
    return () => { io.disconnect(); window.removeEventListener('keydown', esc) }
  }, [])
  return (<>
    <a className="skip" href="#main">Skip to content</a>
    <header className="nav"><a href="#top" className="mark" aria-label="Thomas Matsuka Olubuyi, home">TM<span>/</span></a>
      <button className="burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      <nav id="menu" aria-label="Primary" className={open ? 'open' : ''}>
        {links.map(l => <a key={l} href={`#${l}`} aria-current={active === l ? 'true' : undefined} onClick={() => setOpen(false)}>{cap(l)}</a>)}
        <a className="btn solid" href={CV} download="Thomas-Matsuka-Olubuyi-CV.pdf"><Download size={16} aria-hidden />Download CV</a>
      </nav></header>
    <main id="main">
      <section id="top" className="hero">
        <p className="tag">Nairobi, Kenya</p>
        <h1>THOMAS<br />MATSUKA<br />OLUBUYI</h1>
        <p className="role">Software Developer | IT Support &amp; Systems Specialist | Customer Support</p>
        <p className="lead">Software development combined with IT operations, networking, systems support and customer service.</p>
        <div className="row"><a className="btn solid" href="#projects">Explore My Work</a><a className="btn" href={CV} download="Thomas-Matsuka-Olubuyi-CV.pdf"><Download size={16} aria-hidden />Download CV</a><a className="btn" href="#contact">Contact</a></div>
      </section>
      <section id="about"><h2><i>01</i>About</h2><p className="summary">{summary}</p>
        <h3>Core competencies</h3><ul className="grid2">{competencies.map(c => <li key={c}>{c}</li>)}</ul></section>
      <section id="experience"><h2><i>02</i>Experience</h2>
        <ol className="tl">{roles.map(r => <li key={r.title + r.dates}><p className="mono">{r.dates}</p><h3>{r.title}</h3><p className="org">{r.org}</p>
          <ul>{r.points.map(p => <li key={p}>{p}</li>)}</ul></li>)}</ol></section>
      <section id="projects"><h2><i>03</i>Selected technical projects</h2>
        {projects.map((p, i) => <article key={p.name} className={i === 0 ? 'proj feat' : 'proj'}><p className="mono">{p.stack}</p><h3>{p.name}</h3>
          <ul>{p.points.map(x => <li key={x}>{x}</li>)}</ul>
          <a className="btn" href={p.repo} target="_blank" rel="noopener noreferrer"><Github size={16} aria-hidden />View repository<ArrowUpRight size={14} aria-hidden /></a></article>)}</section>
      <section id="skills"><h2><i>04</i>Technical skills</h2>
        {Object.entries(skills).map(([g, items]) => <div key={g} className="grp"><h3>{g}</h3><ul className="chips">{items.map(s => <li key={s}>{s}</li>)}</ul></div>)}</section>
      <section id="education"><h2><i>05</i>Education &amp; credentials</h2>
        {education.map(e => <div key={e.t} className="edu"><p className="mono">{e.d}</p><h3>{e.t}</h3><p className="org">{e.o}</p></div>)}
        <h3>Certifications and professional training</h3>
        <ul className="certs">{certs.map(([t, o, d]) => <li key={t}><strong>{t}</strong><span>{o}</span><span className="mono">{d}</span></li>)}</ul>
        <p className="note">Credential IDs and verification links available on request.</p>
        <h3>Leadership and community</h3><p>Ambassador, Africa Agility Foundation: runs DigiSense, a digital literacy initiative.</p></section>
      <section id="contact"><h2><i>06</i>Contact</h2>
        <ul className="contact">
          <li><Mail aria-hidden /><a href="mailto:tommiespice@gmail.com">tommiespice@gmail.com</a></li>
          <li><Phone aria-hidden /><a href="tel:+254795570351">0795 570 351</a></li>
          <li><MapPin aria-hidden />Nairobi, Kenya</li>
          <li><Github aria-hidden /><a href={GH} target="_blank" rel="noopener noreferrer">github.com/Matsukatm</a></li>
          <li><ArrowUpRight aria-hidden /><a href="https://matsuka-portfolio.netlify.app" target="_blank" rel="noopener noreferrer">matsuka-portfolio.netlify.app</a></li></ul>
        <a className="btn solid" href="mailto:tommiespice@gmail.com?subject=Hello%20Thomas"><Mail size={16} aria-hidden />Send an email</a></section>
    </main>
    <footer><p>© {new Date().getFullYear()} Thomas Matsuka Olubuyi. Software Developer | IT Support &amp; Systems Specialist. Nairobi, Kenya.</p>
      <p><a href={GH} target="_blank" rel="noopener noreferrer">GitHub</a> · <a href="#top"><ArrowUp size={14} aria-hidden /> Back to top</a></p></footer>
  </>)
}
