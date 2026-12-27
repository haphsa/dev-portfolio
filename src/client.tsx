import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Bento } from './components/Bento';
import { Expanded } from './components/Expanded';
import { StarDock } from './components/StarDock';
import { StarLayer } from './three/StarLayer';
import { SectionId, sectionNames } from './app-data';
import { ResumeButton } from './components/ResumeButton';
import { baseCss } from './styles/base';
import { tileCss } from './styles/tiles';
import { viewCss } from './styles/views';
import { starCss } from './styles/stars';

const COMPACT = '(max-width: 760px), (max-aspect-ratio: 1/1)';

function App() {
  const [compact, setCompact] = useState(window.matchMedia(COMPACT).matches);
  const [active, setActive] = useState<SectionId | null>(null);
  const [view, setView] = useState<{ id: SectionId; origin: DOMRect | null } | null>(null);
  const [project, setProject] = useState('timetrail');
  const [menu, setMenu] = useState(false);
  const [starError, setStarError] = useState('');
  const returnFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onPopState = (event: PopStateEvent) => {
      const state = event.state as { portfolioView?: boolean; id?: SectionId; project?: string } | null;
      if (state?.portfolioView && state.id && state.id in sectionNames) {
        setProject(state.project || 'timetrail');
        setView((current) => ({ id: state.id!, origin: current?.origin ?? null }));
        return;
      }
      setView(null);
      setTimeout(() => returnFocus.current?.focus({ preventScroll: true }), 30);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia(COMPACT);
    const on = () => setCompact(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);

  const open = useCallback((id: SectionId, p?: string) => {
    const nextProject = p || project;
    window.history.pushState({ portfolioView: true, id, project: nextProject }, '', window.location.href);
    if (p) setProject(p);
    setMenu(false);
    setActive(null);
    setView((current) => {
      if (current) return { id, origin: current.origin };
      returnFocus.current = document.activeElement as HTMLElement;
      return { id, origin: document.querySelector(`[data-section="${id}"]`)?.getBoundingClientRect() ?? null };
    });
  }, [project]);

  const close = useCallback(() => {
    if (window.history.state?.portfolioView) {
      window.history.back();
      return;
    }
    setView(null);
    setTimeout(() => returnFocus.current?.focus({ preventScroll: true }), 30);
  }, []);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (menu) setMenu(false);
      else if (!view) setActive(null);
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [menu, view]);

  return (
    <>
      <Bento compact={compact} active={active} setActive={setActive} open={open} menu={() => setMenu(true)} hidden={!!view || menu} />
      {view && <Expanded view={view} go={open} close={close} project={project} setProject={setProject} />}
      <StarDock lit={view ? view.id : active} open={open} hover={(s) => { if (!view) setActive(s); }} error={starError} />
      {menu && (
        <div className="menu" role="dialog" aria-modal="true" aria-label="Menu">
          <button className="pill close-menu" autoFocus onClick={() => setMenu(false)}>Close ×</button>
          <ul>{(Object.keys(sectionNames) as SectionId[]).map((s) => <li key={s}><button onClick={() => {
            // The introduction lives on the homepage: close the menu and return to it.
            if (s === 'intro') { setMenu(false); window.scrollTo({ top: 0 }); } else open(s);
          }}>{sectionNames[s]}</button></li>)}</ul>
          <ResumeButton big />
        </div>
      )}
      <StarLayer scope={menu ? 'menu' : view ? 'view' : 'grid'} onError={setStarError} />
    </>
  );
}

const stylesheet = document.createElement('style');
stylesheet.textContent = [baseCss, tileCss, viewCss, starCss].join('\n');
document.head.append(stylesheet);

createRoot(document.getElementById('root')!).render(<App />);
