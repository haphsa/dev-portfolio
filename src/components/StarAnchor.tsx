import React from 'react';
import { Sparkle } from './art';

/** A place where the supplied star model is drawn. The flat glyph shows only until the model is ready. */
export function StarAnchor({ kind, rot, className }: { kind: 'nav' | 'big' | 'mid'; rot?: string; className: string }) {
  return (
    <span className={`star-anchor ${className}`} data-star={kind} data-rot={rot} aria-hidden="true">
      <Sparkle />
    </span>
  );
}
