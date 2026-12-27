import React from 'react';
import { assets } from '../app-data';

export function ResumeButton({ round = false, big = false }: { round?: boolean; big?: boolean }) {
  const label = big ? 'Download résumé (PDF)' : 'Résumé';
  return (
    <a
      className={round ? 'round' : big ? 'pill solid' : 'link'}
      href={assets.resumePdf}
      download="Hafsa-Razzaq-Resume.pdf"
      aria-label="Download résumé as PDF"
      title="Download résumé"
    >
      {round ? '↓' : <>{label} <span aria-hidden="true">↓</span></>}
    </a>
  );
}
