const asset = (name: string) => `${import.meta.env.BASE_URL}assets/${name}`;

export const assets = {
  star: asset('chrome_star.glb'),
  resumePdf: asset('Hafsa-Razzaq-Resume.pdf'),
  portrait: asset('portrait.jpeg'),
};
export const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export type SectionId = 'intro' | 'about' | 'projects' | 'tech' | 'experience' | 'contact';
export const sectionNames: Record<SectionId, string> = {
  intro: 'Introduction', about: 'About', projects: 'Projects', tech: 'Tech Stack', experience: 'Experience', contact: 'Contact',
};
