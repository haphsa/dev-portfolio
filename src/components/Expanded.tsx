import React, { useEffect, useRef, useState } from 'react';
import { reducedMotion, SectionId, sectionNames } from '../app-data';
import { ProjectsView } from './ProjectsView';
import { AboutView, ContactView, ExperienceView, TechView } from './Views';
import { Sparkle } from './art';

type Props = {
  view: {id: SectionId;origin: DOMRect | null;};go: (s: SectionId) => void;close: () => void;
  project: string;setProject: (p: string) => void;
};

export function Expanded({ view, go, close, project, setProject }: Props) {
  const panel = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const [closing, setClosing] = useState(false);
  const o = view.origin;
  const from = o ?
  `inset(${Math.max(0, o.top - 8)}px ${Math.max(0, window.innerWidth - o.right - 8)}px ${Math.max(0, window.innerHeight - o.bottom - 8)}px ${Math.max(0, o.left - 8)}px)` :
  'inset(20% 20% 20% 20%)';

  const animate = (reverse: boolean) =>
  panel.current?.animate(
    reverse ? [{ clipPath: 'inset(0px 0px 0px 0px)', opacity: 1 }, { clipPath: from, opacity: 0.2 }] : [{ clipPath: from, opacity: 0.4 }, { clipPath: 'inset(0px 0px 0px 0px)', opacity: 1 }],
    { duration: reducedMotion ? 1 : 520, easing: 'cubic-bezier(.7,0,.2,1)', fill: reverse ? 'forwards' : 'none' }
  );

  const dismiss = () => {
    if (closing) return;
    setClosing(true);
    const a = animate(true);
    if (a) a.onfinish = close;else close();
  };

  useEffect(() => {animate(false);}, []);
  useEffect(() => {
    body.current?.scrollTo(0, 0);
    panel.current?.focus({ preventScroll: true });
  }, [view.id]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {if (e.key === 'Escape') dismiss();};
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  });

  return (
    <div className="expanded" ref={panel} role="dialog" aria-label={sectionNames[view.id]} tabIndex={-1}>
      <header className="ex-bar">
        <button className="pill" onClick={dismiss}>← Back to grid</button>
        <span className="ex-title">{sectionNames[view.id]}</span>
        <button className="round" onClick={dismiss} aria-label="Close section">×</button>
      </header>
      <div className="ex-body" ref={body}>
        <div key={view.id} className="ex-content">
          {view.id === 'about' && <AboutView go={go} />}
          {view.id === 'projects' && <ProjectsView current={project} select={setProject} />}
          {view.id === 'tech' && <TechView />}
          {view.id === 'experience' && <ExperienceView go={(s) => { setProject('timetrail'); go(s); }} />}
          {view.id === 'contact' && <ContactView />}
        </div>
        <p data-fuser-slot-id="section-body-5658d819" className="ex-foot"><Sparkle /> Hafsa Razzaq · Full-Stack Developer</p>
      </div>
    </div>);

}