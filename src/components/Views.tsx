import React, { useState } from 'react';
import { about, experience, profile, stack } from '../data/portfolio';
import { SectionId } from '../app-data';
import { Portrait, Sparkle } from './art';
import { ResumeButton } from './ResumeButton';
import { StarAnchor } from './StarAnchor';

export function AboutView({ go }: {go: (section: SectionId) => void;}) {
  return (
    <div className="about-view">
      <Portrait />
      <div>
        <h2 data-fuser-slot-id="section-title-4c1aa080" className="display">A frontend start.<br />A full-stack habit.</h2>
        {about.map((t) => <p data-fuser-slot-id={{ "I studied Computer Science at COMSATS and started from the interface side. That frontend foundation grew into full-stack work with TypeScript, React and NestJS, on both web and mobile with React Native.": "section-body-ef91fcef", "I build and maintain products, develop REST APIs, work with databases and dig into the issues that don\u2019t explain themselves. I care about the product thinking behind the code: what the person using it actually needs, and the simplest solid way to get them there.": "section-body-4a410f51" }[t]} key={t} className="lede">{t}</p>)}
        <section>
          <h3 data-fuser-slot-id="section-title-5ac15743">Education</h3>
          <div className="edu"><span data-fuser-slot-id="section-text-da929603">{profile.education.years}</span><div><b>{profile.education.degree}</b><p data-fuser-slot-id="section-body-8086a08b">{profile.education.school}</p></div></div>
        </section>
        <section>
          <h3>Explore</h3>
          <div className="about-nav">
            <button className="pill" onClick={() => go('projects')}>Projects <span aria-hidden="true">↗</span></button>
            <button className="pill" onClick={() => go('experience')}>Experience <span aria-hidden="true">↗</span></button>
          </div>
        </section>
      </div>
    </div>);

}

export function TechView() {
  return (
    <div>
      <div className="view-title"><h2 data-fuser-slot-id="section-title-d89acba1" className="display">Tech Stack /</h2><StarAnchor kind="mid" className="tech-star" rot="0.5,0.6,0.7" /></div>
      <div className="stack">
        {stack.map((g) =>
        <section key={g.group}>
            <h3 data-fuser-slot-id={{ "Frontend": "section-title-3feab1e1", "Backend": "section-title-bafc1598", "Databases": "section-title-b2feb87f", "Creative & AI": "section-title-be9bd783", "Tools & workflow": "section-title-6169721b", "How I work": "section-title-946f5138" }[g.group]}>{g.group}</h3>
            <ul>{g.items.map((i) => <li key={i}><Sparkle />{i}</li>)}</ul>
          </section>
        )}
      </div>
    </div>);

}

export function ExperienceView({ go }: {go: (s: SectionId) => void;}) {
  return (
    <div>
      <h2 data-fuser-slot-id="section-title-9c15c4dc" className="display">Experience /</h2>
      {experience.map((x, i) =>
      <article key={x.company} className={i ? 'role' : 'role primary'}>
          <div><h3 data-fuser-slot-id={{ "ByteMage": "section-title-bbfd5e48", "P1 Games": "section-title-b46f219f" }[x.company]}>{x.company}</h3><span className="note">{x.when}</span></div>
          <div>
            <h4 data-fuser-slot-id={{ "Full Stack Associate Developer": "section-title-df1771b7", "Game Developer (Volunteer)": "section-title-d10a6578" }[x.role]}>{x.role}</h4>
            {x.summary && <p className="role-summary">{x.summary}</p>}
            <ul>{x.points.map((p) => <li key={p}>{p}</li>)}</ul>
            {x.tech && <p className="note role-tech"><b>Technologies:</b> {x.tech.join(' · ')}</p>}
            {!i && <div className="role-actions">
              <button data-fuser-slot-id="section-button-text-fd0626fc" className="pill" onClick={() => go('projects')}>See TimeTrail, built here ↗</button>
              {x.letterUrl && <a className="pill" href={x.letterUrl} download="Hafsa-Razzaq-Experience-Letter.pdf">Download experience letter <span aria-hidden="true">↓</span></a>}
            </div>}
            {x.projectUrl && <p className="role-project-link"><a className="pill" href={x.projectUrl} target="_blank" rel="noreferrer">View Purrfect Farm on itch.io <span aria-hidden="true">↗</span></a></p>}
          </div>
        </article>
      )}
    </div>);

}

export function ContactView() {
  const [copied, setCopied] = useState('');
  const copy = async () => {
    try {await navigator.clipboard.writeText(profile.email);setCopied('Address copied');} catch {setCopied('Select the address to copy');}
  };
  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent('Hello Hafsa')}`;
  // wa.me takes the number as digits only, country code first.
  const whatsapp = `https://wa.me/${profile.phone.replace(/\D/g, '')}?text=${encodeURIComponent('Hello Hafsa, I saw your portfolio.')}`;
  return (
    <div className="contact-view">
      <div className="cv-hero">
        <div>
          <p data-fuser-slot-id="hero-body-5903456f" className="kicker">Get in touch</p>
          <h2 data-fuser-slot-id="section-title-a4e83b07" className="display cv-title">Let’s<br />connect.</h2>
          <p data-fuser-slot-id="section-body-31874316" className="lede">Hiring, collaborating or planning a product for your business? I’d be glad to hear about it. Send a few lines about the role or the idea.</p>
          <div className="cv-actions">
            <a data-fuser-slot-id="hero-link-text-fa06ef4a" className="pill solid" href={mailto}>Email me <span aria-hidden="true">↗</span></a>
            <a data-fuser-slot-id="hero-link-text-792626b8" className="pill" href={whatsapp} target="_blank" rel="noreferrer">WhatsApp me <span aria-hidden="true">↗</span></a>
            <button className="pill" onClick={copy} aria-live="polite">{copied || 'Copy Email'}</button>
            <ResumeButton big />
          </div>
        </div>
        <div className="cv-art" aria-hidden="true">
          <StarAnchor kind="mid" className="cv-star" rot="-0.3,-0.6,0.45" />
        </div>
      </div>
      <dl className="cv-channels">
        <div><dt data-fuser-slot-id="section-label-2a1cda4a">Email</dt><dd><a data-fuser-slot-id="section-link-4e6c20ea" href={`mailto:${profile.email}`}>{profile.email}</a></dd></div>
        <div><dt data-fuser-slot-id="section-label-902f8482">LinkedIn</dt><dd><a data-fuser-slot-id="section-link-0f67c073" href={profile.linkedin} target="_blank" rel="noreferrer">{profile.linkedinLabel} ↗</a></dd></div>
        <div><dt data-fuser-slot-id="section-label-2e8fd0ec">GitHub</dt><dd><a data-fuser-slot-id="section-link-3aaec029" href={profile.github} target="_blank" rel="noreferrer">github.com/haphsa ↗</a></dd></div>
        <div><dt data-fuser-slot-id="section-label-c17b82e1">Phone</dt><dd><a data-fuser-slot-id="section-link-text-c4a23a80" href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a></dd></div>
      </dl>
    </div>);

}