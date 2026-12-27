import React from 'react';
import { Portrait, Sparkle } from './art';
import { assets, SectionId } from '../app-data';
import { profile, projects, experience } from '../data/portfolio';
import { ResumeButton } from './ResumeButton';
import { StarAnchor } from './StarAnchor';

export type Open = (id: SectionId, project?: string) => void;
const Arrow = () => <span aria-hidden="true">↗</span>;

export function HeroTile({ open }: {open: Open;}) {
  return (
    <>
      <header className="bar">
        <span className="brand"><Sparkle /> {profile.name}</span>
        <nav aria-label="Sections">
          {(['projects', 'about', 'tech', 'contact'] as SectionId[]).map((s) =>
          <button key={s} className="link" onClick={() => open(s)}>{s[0].toUpperCase() + s.slice(1)}</button>
          )}
          <ResumeButton round />
        </nav>
      </header>
      <span className="slash hero-slash">/</span>
      <h1 className="hero-title"><span data-fuser-slot-id="hero-text-5fc6c579">Full Stack</span><span data-fuser-slot-id="hero-text-54ceb131">Developer.</span></h1>
      <div className="hero-copy">
        <p data-fuser-slot-id="hero-body-5f164e98">Building web and mobile products with React, TypeScript and NestJS.</p>
        <button data-fuser-slot-id="hero-button-text-70deac53" className="pill" onClick={() => open('projects')}>View My Work <Arrow /></button>
      </div>
      <StarAnchor kind="big" className="hero-star" />
    </>);
}

export function AboutTile({ menu }: {menu: () => void;}) {
  return (
    <>
      <Portrait />
      <button className="menu-btn" onClick={menu}><i /> MENU</button>
      <div className="about-copy">
        <h2 className="head"><span data-fuser-slot-id="section-text-1ee1eb89">Developer.</span><span data-fuser-slot-id="section-text-9e846d00">Problem Solver.</span><span data-fuser-slot-id="section-text-ff7cc39d">Innovator.</span></h2>
        <span className="slash">/</span>
        <p data-fuser-slot-id="section-body-22e99191">I’m Hafsa, a Computer Science graduate who grew from frontend into full-stack, building software around the people using it.</p>
      </div>
    </>);
}

export function ProjectsTile({ open }: {open: Open;}) {
  const [main, ...rest] = projects;
  return (
    <>
      <span data-fuser-slot-id="section-text-651a516e" className="mono-h">H.</span>
      <button data-fuser-slot-id="section-button-text-e099c299" className="link view-all" onClick={() => open('projects')}>View All Projects <Arrow /></button>
      <h2 data-fuser-slot-id="section-title-ae0c3b7f" className="head proj-title">Featured Projects <span className="slash">/</span></h2>
      <div className="proj-grid">
        <button className="thumb main" onClick={() => open('projects', main.id)} aria-label={`Open ${main.name}`}>
          <StarAnchor kind="mid" rot="0.1,-0.35,0.2" className="project-card-star" />
          <b>{main.name}</b>
        </button>
        <div className="proj-info">
          <h3>{main.name}</h3>
          <p>{main.short}</p>
        </div>
        <div className="proj-side">
          {rest.map((p) =>
          <button key={p.id} className="thumb" onClick={() => open('projects', p.id)} aria-label={`Open ${p.name}`}>
            <StarAnchor kind="mid" rot={p.id === 'fashion3d' ? '-0.25,0.4,-0.15' : '0.3,0.15,-0.35'} className="project-card-star" />
            <b data-fuser-slot-id={{ "timetrail": "section-text-744b5839", "fashion3d": "section-text-508f7856", "krow8": "section-text-67fdd2f9" }[p.id]}>{p.name}</b>
          </button>
          )}
        </div>
      </div>
    </>);
}

const techList: [string, string][] = [['React', '⚛'], ['TypeScript', 'TS'], ['Next.js', 'N'], ['NestJS', '⬢'], ['Node.js', '⬡'], ['PostgreSQL', 'Pg'], ['Three.js', '△']];

export function TechTile() {
  return (
    <>
      <h2 data-fuser-slot-id="section-title-7dc6c506" className="head tech-title">Tech Stack <span className="slash">/</span></h2>
      <span data-fuser-slot-id="section-text-4d7189b6" className="motto">Code. Build. Iterate.</span>
      <ul className="tech-list">
        {techList.map(([name, glyph]) => <li key={name}><i aria-hidden="true">{glyph}</i>{name}</li>)}
      </ul>
      <p data-fuser-slot-id="section-body-410ed1b1" className="tech-more">+ React Native · Tailwind CSS · SQL · Swagger · Jira</p>
    </>);
}

export function ContactTile({ open }: {open: Open;}) {
  return (
    <>
      <h2 className="head contact-title"><span data-fuser-slot-id="section-text-2931e316">Let’s build</span><span data-fuser-slot-id="section-text-ce0cb14b">something amazing</span><span data-fuser-slot-id="section-text-a9bfa94b">together.</span></h2>
      <p data-fuser-slot-id="section-body-6c51d051" className="contact-sub">Open to opportunities, collaborations and creative projects.</p>
      <div className="contact-row">
        <button data-fuser-slot-id="section-button-text-e978ae67" className="pill" onClick={() => open('contact')}>Get in Touch <Arrow /></button>
        <a data-fuser-slot-id="section-link-text-12c02829" className="link" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
        <a data-fuser-slot-id="section-link-5bf9afb1" className="link" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        <a data-fuser-slot-id="section-link-5b510d1b" className="link" href={`mailto:${profile.email}`}>Email</a>
        {assets.resumePdf && <ResumeButton />}
      </div>
    </>);
}

export function ExperienceTile() {
  return (
    <>
      <div className="xp">
        <h2 data-fuser-slot-id="section-title-b46cedc4" className="head xp-title"><Sparkle className="violet" /> Experience</h2>
        {experience.map((x, i) =>
        <div key={x.company} className={i ? 'job' : 'job lead'}>
            <h3 data-fuser-slot-id={{ "ByteMage": "section-title-fcd7b616", "P1 Games": "section-title-6ccddff2" }[x.company]}>{x.company}</h3>
            <p data-fuser-slot-id={{ "Full Stack Associate Developer": "section-body-e9f097b8", "Game Developer (Volunteer)": "section-body-ad3291d1" }[x.role]}>{x.role}</p>
          </div>
        )}
        <p className="legal">© 2026 {profile.name}</p>
      </div>
      <div className="xp-side">
        <p data-fuser-slot-id="section-body-a74bc95f" className="based">Full Stack Developer<br />Based in Pakistan</p>
        <p data-fuser-slot-id="section-body-6dcdc943">React / TypeScript / Next.js<br />NestJS / Node.js / PostgreSQL<br />Three.js / APIs / Database design</p>
        <span className="barcode" aria-hidden="true" />
      </div>
    </>);
}