import React from 'react';
import { SectionId, sectionNames } from '../app-data';
import { StarAnchor } from './StarAnchor';

const stations: SectionId[] = ['about', 'projects', 'tech', 'experience', 'contact'];

type Props = { lit: SectionId | null; open: (s: SectionId) => void; hover: (s: SectionId | null) => void; error: string };

export function StarDock({ lit, open, hover, error }: Props) {
  return (
    <nav className="dock" aria-label="Star navigation">
      <span className="dock-hint" role={error ? 'status' : undefined}>{error || 'Pick a star to open a section'}</span>
      <ul>
        {stations.map((id) => (
          <li key={id}>
            <button
              className={`station${lit === id ? ' lit' : ''}`}
              aria-current={lit === id ? 'true' : undefined}
              onClick={() => open(id)}
              onPointerEnter={(e: any) => { if (e.pointerType === 'mouse') hover(id); }}
              onPointerLeave={(e: any) => { if (e.pointerType === 'mouse') hover(null); }}
              onFocus={(e: any) => { if (e.target.matches(':focus-visible')) hover(id); }}
              onBlur={() => hover(null)}
            >
              <StarAnchor kind="nav" className="station-star" />
              <span className="station-name">{sectionNames[id]}</span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
