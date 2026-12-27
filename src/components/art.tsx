import React, { useEffect, useState } from 'react';
import { subscribePortrait } from '../lib/portrait';
import type { ProjectId } from '../data/portfolio';

export const Sparkle = ({ className = '' }: {className?: string;}) =>
<svg className={`sparkle ${className}`} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 0C12.6 8 16 11.4 24 12C16 12.6 12.6 16 12 24C11.4 16 8 12.6 0 12C8 11.4 11.4 8 12 0Z" fill="currentColor" />
  </svg>;

export function Portrait() {
  const [src, setSrc] = useState('');
  useEffect(() => subscribePortrait(setSrc), []);
  return (
    <div className="portrait">
      {src ? <img src={src} alt="Black and white editorial portrait of Hafsa Razzaq with a soft violet rim light" /> : <span data-fuser-slot-id="section-text-91c003ea" className="portrait-wait">Developing portrait</span>}
      <i className="block b1"><Sparkle /></i>
    </div>);
}

/** Flat drawings standing in for screenshots, one visual language per project. */
export function ProjectArt({ id, label = false }: {id: ProjectId;label?: boolean;}) {
  return (
    <div className={`art art-${id}`}>
      {id === 'timetrail' &&
      <svg viewBox="0 0 200 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          {Array.from({ length: 11 }, (_, i) => <path key={i} d={`M${i * 20} 0V120`} stroke="#fff" strokeWidth=".4" opacity=".1" />)}
          {[[18, 26, 74], [62, 42, 96], [34, 58, 52], [96, 74, 70], [48, 90, 108]].map(([x, y, w], i) =>
          <rect key={y} x={x} y={y} width={w} height="8" rx="1" fill={i === 1 ? '#8b5cf6' : '#b9b9c2'} opacity={i === 1 ? 1 : 0.35 + i * 0.08} />
          )}
          <path d="M122 14V108" stroke="#a78bfa" strokeWidth=".8" />
          {Array.from({ length: 41 }, (_, i) => <path key={'t' + i} d={`M${i * 5} 118V${i % 5 ? 114 : 110}`} stroke="#777" strokeWidth=".5" />)}
        </svg>
      }
      {id === 'fashion3d' &&
      <svg viewBox="0 0 200 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <g fill="none" stroke="#c2b4f5" strokeWidth=".7">
            <path d="M36 22h12q10 10 20 0h12l4 24-9 3 4 52H37l4-52-9-3Z" />
            <path d="M108 34h30l18 68H90Z" />
            <path d="M160 30q14-12 26 0l-5 44h-16Z" />
            <path d="M58 32v62M123 40v56M173 26v44" strokeDasharray="3 3" opacity=".6" />
          </g>
        </svg>
      }
      {id === 'krow8' &&
      <svg viewBox="0 0 200 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <g fill="none" stroke="#d0d0d6" strokeWidth=".6">
            {Array.from({ length: 21 }, (_, i) => <path key={i} d={`M${i * 10} 0V120`} opacity=".12" />)}
            <path d="M58 22 82 12q18 14 36 0l24 10 20 30-18 9-9-13v62H65V48l-9 13-18-9Z" />
            <path d="M65 48q14-6 8-24M135 48q-14-6-8-24M100 20v90" strokeDasharray="3 3" />
            <path d="M20 104h160" />{Array.from({ length: 33 }, (_, i) => <path key={'t' + i} d={`M${20 + i * 5} 104v${i % 4 ? 3 : 6}`} />)}
          </g>
          <text x="166" y="20" fill="#eee" fontSize="10" textAnchor="end" letterSpacing="3">KROW8</text>
        </svg>
      }
      {label && <span data-fuser-slot-id="section-text-0b9b8407" className="art-label">Screenshot placeholder</span>}
    </div>);
}
