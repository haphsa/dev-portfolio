import React, { useRef } from 'react';
import { SectionId, sectionNames } from '../app-data';
import { AboutTile, ContactTile, ExperienceTile, HeroTile, Open, ProjectsTile, TechTile } from './Tiles';

type Row = { grow: number; cells: [SectionId, number][] };

const wide: Row[] = [
  { grow: 305, cells: [['intro', 480], ['about', 540]] },
  { grow: 192, cells: [['tech', 462], ['projects', 543]] },
  { grow: 163, cells: [['contact', 562], ['experience', 445]] },
];
const compactRows: Row[] = [
  { grow: 220, cells: [['intro', 1]] },
  { grow: 260, cells: [['about', 1]] },
  { grow: 150, cells: [['tech', 1], ['experience', 1]] },
  { grow: 160, cells: [['projects', 1]] },
  { grow: 130, cells: [['contact', 1]] },
];

const previews: Record<SectionId, string> = {
  intro: '',
  about: 'B.S. Computer Science, COMSATS 2021 — 2025',
  projects: 'TimeTrail · Fashion3D · Krow8, with my role in each',
  tech: 'Frontend, backend, databases, creative and tooling',
  experience: 'ByteMage associate developer · P1 Games volunteer',
  contact: 'Email, LinkedIn, GitHub and a downloadable résumé',
};

type Props = {
  compact: boolean; active: SectionId | null; setActive: (s: SectionId | null) => void;
  open: Open; menu: () => void; hidden: boolean;
};

export function Bento({ compact, active, setActive, open, menu, hidden }: Props) {
  const pointer = useRef('mouse');
  const wasActive = useRef(false);
  const rows = compact ? compactRows : wide;
  const content = (id: SectionId) => {
    switch (id) {
      case 'intro': return <HeroTile open={open} />;
      case 'about': return <AboutTile menu={menu} />;
      case 'projects': return <ProjectsTile open={open} />;
      case 'tech': return <TechTile />;
      case 'experience': return <ExperienceTile />;
      case 'contact': return <ContactTile open={open} />;
    }
  };
  return (
    <main className={`bento${compact ? ' compact' : ''}${hidden ? ' behind' : ''}`} inert={hidden}>
      {rows.map((row, r) => {
        const rowActive = row.cells.some(([id]) => id === active);
        return (
          <div className="row" key={r} style={{ flexGrow: row.grow * (rowActive ? (compact ? 1.1 : 1.2) : 1) }}>
            {row.cells.map(([id, w]) => (
              <section
                key={id}
                data-section={id}
                className={`tile t-${id}${active === id ? ' active' : ''}${active && active !== id ? ' quiet' : ''}`}
                style={{ flexGrow: w * (active === id ? 1.24 : 1) }}
                aria-label={sectionNames[id]}
                tabIndex={id === 'intro' ? 0 : undefined}
                onClick={id === 'intro' ? (e: any) => {
                  // The introduction never opens a view. Touch has no hover, so a tap expands it and a second tap settles it.
                  if (pointer.current !== 'mouse' && !e.target.closest('button, a')) setActive(wasActive.current ? null : id);
                } : undefined}
                onPointerEnter={(e: any) => { if (e.pointerType === 'mouse') setActive(id); }}
                onPointerLeave={(e: any) => { if (e.pointerType === 'mouse') setActive(null); }}
                onPointerDownCapture={(e: any) => { pointer.current = e.pointerType; wasActive.current = active === id; }}
                onFocus={(e: any) => { if (e.target.matches(':focus-visible')) setActive(id); }}
                onBlur={(e: any) => { if (pointer.current === 'mouse' && !e.currentTarget.contains(e.relatedTarget)) setActive(null); }}
              >
                {id !== 'intro' && <button
                  className="hit"
                  aria-label={`Open ${sectionNames[id]}`}
                  onClick={(e: any) => {
                    // Touch: first tap previews, second tap opens. Keyboard and mouse open directly.
                    if (e.detail !== 0 && pointer.current !== 'mouse' && !wasActive.current) setActive(id);
                    else open(id);
                  }}
                />}
                <div className="inner">{content(id)}</div>
                {id !== 'intro' && <div className="preview" aria-hidden="true"><span>{previews[id]}</span><b>Open ↗</b></div>}
              </section>
            ))}
          </div>
        );
      })}
    </main>
  );
}
