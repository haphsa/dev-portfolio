import React from 'react';
import { projects, ProjectId } from '../data/portfolio';
import { ProjectArt } from './art';
import { OtherProjects } from './OtherProjects';

export function ProjectsView({ current, select }: {current: string;select: (id: ProjectId | 'other') => void;}) {
  const other = current === 'other';
  const p = projects.find((x) => x.id === current) || projects[0];
  return (
    <div className={`project p-${other ? 'other' : p.id}`}>
      <div className="tabs" role="tablist" aria-label="Projects">
        {projects.map((x, i) =>
        <button data-fuser-slot-id={{ "timetrail": "project-text-7b1af606", "fashion3d": "project-text-394c2319", "krow8": "project-text-3643b532" }[x.id]} key={x.id} role="tab" aria-selected={!other && x.id === p.id} onClick={() => select(x.id)}>
            <small data-fuser-slot-id="project-text-3654db45">0{i + 1}</small>{x.name}
          </button>
        )}
        <button data-fuser-slot-id="project-button-text-6ae5e649" role="tab" className="tab-other" aria-selected={other} onClick={() => select('other')}>
          <small data-fuser-slot-id="project-text-78c0990f">Also</small>Other Projects
        </button>
      </div>
      {other ? <OtherProjects /> :
      <article key={p.id} className="case">
        <div className="case-head">
          <p className="kicker">{p.kind}</p>
          <h2 className="display">{p.name}</h2>
          <p className="lede">{p.overview}</p>
          {p.recognition && <p className="recognition"><b>Recognition</b>{p.recognition}</p>}
        </div>
        <div className={`case-visual${p.id === 'timetrail' ? ' time-visual' : ''}${p.id === 'krow8' ? ' krow8-visual' : ''}`}>
          <figure className={p.id === 'timetrail' ? 'time-web-figure' : undefined}>
            {p.id === 'timetrail' ?
            <div className="art art-timetrail time-web-art">
              <img src={`${import.meta.env.BASE_URL}assets/timetrail-web.png`} alt="TimeTrail web application screenshot" loading="lazy" decoding="async" />
            </div> : p.id === 'fashion3d' ?
            <div className="art art-fashion3d">
              <img src={`${import.meta.env.BASE_URL}assets/fashion3dgifdemo.gif`} alt="Fashion3D project demonstration animation" loading="lazy" decoding="async" />
            </div> :
            p.id === 'krow8' ?
            <div className="art art-krow8 krow8-demo-art">
              <img src={`${import.meta.env.BASE_URL}assets/krow8recgif.gif`} alt="Krow8 website demonstration" loading="lazy" decoding="async" />
            </div> :
            <ProjectArt id={p.id} label />}
            <figcaption>{p.id === 'timetrail' ? 'TimeTrail web application' : p.id === 'fashion3d' ? 'Fashion3D demo animation' : 'Krow8 website demo'}</figcaption>
          </figure>
          {p.id === 'fashion3d' && <figure className="second">
            {p.id === 'fashion3d' ?
            <div className="art art-fashion3d home-screen-art">
              <img src={`${import.meta.env.BASE_URL}assets/fashion3dhomescreen.png`} alt="Fashion3D application home screen" loading="lazy" decoding="async" />
            </div> :
            <ProjectArt id={p.id} label />}
            <figcaption>Fashion3D home screen</figcaption>
          </figure>}
        </div>
        <section><h3 data-fuser-slot-id="section-title-9e00c1d6">Purpose</h3><p>{p.purpose}</p></section>
        <section>
          <h3 data-fuser-slot-id="section-title-404ddef9">My role</h3>
          {p.roleSummary && <p>{p.roleSummary}</p>}
          {p.role.length > 0 && <ul>{p.role.map((r) => <li key={r}>{r}</li>)}</ul>}
        </section>
        {p.contributions && (
          <section className="full">
            <h3>My Contributions</h3>
            <div className="contribution-grid">
              {p.contributions.map((group) => (
                <div key={group.heading}>
                  <h4>{group.heading}</h4>
                  <ul>{group.points.map((point) => <li key={point}>{point}</li>)}</ul>
                </div>
              ))}
            </div>
          </section>
        )}
        <section className="full">
          <h3>{p.id === 'timetrail' ? 'Where I work in the system' : 'Implementation'}</h3>
          <ol className="flow">{p.flow.map(([t, d]) => <li key={t}><b>{t}</b><span>{d}</span></li>)}</ol>
        </section>
        <section>
          <h3 data-fuser-slot-id="section-title-d784e680">Technologies</h3>
          <ul className="tags">{p.tech.map((t) => <li key={t}>{t}</li>)}</ul>
          {p.techNote && <p className="note">{p.techNote}</p>}
        </section>
        <section className="project-links">
          <h3 data-fuser-slot-id="section-title-b6b24c40">Links</h3>
          {p.liveUrl && <p><a className="pill" href={p.liveUrl} target="_blank" rel="noreferrer">Visit {p.name} <span aria-hidden="true">↗</span></a></p>}
          {p.appStoreUrl && <p><a className="pill" href={p.appStoreUrl} target="_blank" rel="noreferrer">TimeTrail on the App Store <span aria-hidden="true">↗</span></a></p>}
          {p.thesisUrl ?
          <p><a data-fuser-slot-id="section-link-text-bedebb7c" className="pill" href={p.thesisUrl} download="Fashion3D-project-thesis.pdf">{p.id === 'fashion3d' ? 'Download Fashion3D project thesis (PDF)' : 'Download project thesis'} <span aria-hidden="true">↓</span></a></p> :
          p.id === 'fashion3d' && <p data-fuser-slot-id="section-body-21e6a39d" className="note">FYP thesis (DOCX) download coming soon.</p>}
          {p.id === 'krow8' && <p className="note">Website going live soon.</p>}
        </section>
      </article>
      }
    </div>);

}