// Portfolio content sourced from Hafsa Razzaq's provided information.
export const profile = {
  name: 'Hafsa Razzaq',
  title: 'Full-Stack Developer',
  email: 'haphsa.extra@gmail.com',
  phone: '+92 321 6422915',
  linkedin: 'https://www.linkedin.com/in/hafsa-razzaq-28b244284',
  linkedinLabel: 'linkedin.com/in/hafsa-razzaq-28b244284',
  github: 'https://github.com/haphsa',
  education: { school: 'COMSATS', degree: 'Bachelor’s in Computer Science', years: '2021 — 2025' },
};

export const about = [
  'I studied Computer Science at COMSATS and started from the interface side. That frontend foundation grew into full-stack work with TypeScript, React and NestJS, on both web and mobile with React Native.',
  'I build and maintain products, develop REST APIs, work with databases and dig into the issues that don’t explain themselves. I care about the product thinking behind the code: what the person using it actually needs, and the simplest solid way to get them there.',
];

export const experience: {
  company: string; role: string; when: string; summary?: string; points: string[];
  tech?: string[]; letterUrl?: string; projectUrl?: string;
}[] = [
  {
    company: 'ByteMage',
    role: 'Full Stack Associate Developer',
    when: '1 July 2025 – 30 August 2026',
    summary: 'Worked on ByteMage’s in-house workforce management platform, TimeTrail, contributing across frontend, backend, and mobile development. Took on full-stack responsibilities early in my role, working across different areas of the product and contributing to feature development, system improvements, and application modernization.',
    points: [
      'Developed and maintained features across web, backend, and mobile applications.',
      'Implemented administrative functionality and product features based on requirements and feature flags.',
      'Contributed to the frontend and backend revamp of TimeTrail’s web application and improvements to its mobile application.',
      'Designed database schemas, developed new APIs, and optimized existing API calls.',
      'Improved separation of concerns by moving business logic and calculations from the frontend into the backend.',
      'Proposed and implemented a jsPDF-based solution for faster and more complex report generation.',
      'Restructured parts of the mobile codebase to improve readability, maintainability, and scalability.',
      'Investigated and resolved technical issues and user-reported bugs, while proactively identifying and reporting previously undiscovered issues.',
      'Created and maintained documentation for existing and newly developed product functionality, workflows, and APIs using Swagger.',
      'Collaborated with cross-functional teams to brainstorm solutions, discuss technical requirements, and deliver product improvements.',
      'Managed multiple priorities and delivered work within tight project deadlines.',
    ],
    tech: ['React', 'React Native', 'NestJS', 'Node.js', 'TypeScript', 'PostgreSQL', 'TypeORM', 'REST APIs', 'Swagger', 'jsPDF'],
    letterUrl: `${import.meta.env.BASE_URL}assets/Experience%20Letter%20Hafsa.pdf`,
  },
  {
    company: 'P1 Games',
    role: 'Game Developer (Volunteer)',
    when: 'September 2024 – November 2024',
    points: [
      'Contributed to game development as a volunteer.',
      'Practised GitHub-based workflows and version control.',
      'Built software collaboratively as part of a team.',
    ],
    projectUrl: 'https://seanthebawse.itch.io/the-purrfect-farm',
  },
];

export type ProjectId = 'timetrail' | 'fashion3d' | 'krow8';

export const projects: {
  id: ProjectId; name: string; kind: string; short: string; overview: string; purpose: string;
  role: string[]; roleSummary?: string; contributions?: { heading: string; points: string[] }[];
  tech: string[]; techNote?: string; flow: [string, string][]; recognition?: string; liveUrl?: string; appStoreUrl?: string;
  /** Thesis URL or local asset path. An empty string shows a "coming soon" line instead of a link. */
  thesisUrl?: string;
}[] = [
  {
    id: 'timetrail',
    liveUrl: 'https://www.time-trail.io/',
    appStoreUrl: 'https://apps.apple.com/us/app/time-trail-guard/id6446274735',
    name: 'TimeTrail',
    kind: 'Full-Stack Development · Web · Backend · Mobile',
    short: 'In-house workforce management platform. Backend, web and mobile contributions.',
    overview: 'TimeTrail is an in-house workforce management platform developed at ByteMage. I worked across its web, backend, and mobile applications, contributing to feature development, system improvements, bug investigation, and the ongoing evolution of the product.',
    purpose: 'To support workforce management inside the company, across web and mobile, and keep improving as requirements and user needs change.',
    role: [],
    roleSummary: 'My role extended beyond implementing assigned features. I actively identified areas for improvement, proposed technical solutions, and worked on making the existing system more maintainable, scalable, and reliable.',
    contributions: [
      {
        heading: 'Feature Development & Implementation',
        points: [
          'Implemented administrative features and product functionality based on requirements and feature flags.',
          'Worked across the frontend, backend, and mobile applications to deliver and maintain product features.',
          'Designed database schemas and developed APIs to support application functionality.',
        ],
      },
      {
        heading: 'Backend Development & API Optimization',
        points: [
          'Developed new APIs and improved existing API calls and their efficiency.',
          'Improved separation of concerns by moving business logic and calculations from the frontend into the backend.',
          'Created and maintained API documentation using Swagger.',
          'Proposed and implemented a jsPDF-based reporting solution to support faster generation of more complex reports.',
        ],
      },
      {
        heading: 'Mobile Application Development',
        points: [
          'Worked on restructuring the mobile codebase to improve readability, maintainability, and scalability.',
          'Improved code organization while continuing to support the existing application.',
        ],
      },
      {
        heading: 'Product Quality & Technical Troubleshooting',
        points: [
          'Investigated and resolved both technical bugs and user-reported issues.',
          'Proactively identified and reported previously undiscovered bugs.',
          'Worked across application layers to trace issues and improve overall product reliability.',
        ],
      },
      {
        heading: 'Application Revamp & Maintenance',
        points: [
          'Contributed to the TimeTrail application revamp.',
          'Implemented changes while maintaining compatibility with the existing application and ensuring new work did not disrupt established functionality.',
        ],
      },
    ],
    tech: ['React', 'React Native', 'NestJS', 'TypeScript', 'Node.js', 'PostgreSQL', 'TypeORM', 'REST APIs', 'Swagger', 'jsPDF'],
    flow: [['Backend', 'Technical decisions, troubleshooting'], ['Web', 'Frontend features and fixes'], ['Mobile', 'App development and maintenance']],
  },
  {
    id: 'fashion3d',
    thesisUrl: `${import.meta.env.BASE_URL}assets/fashion3D%20thesis.pdf`,
    name: 'Fashion3D',
    kind: 'Final-year project · AI + 3D',
    short: 'AI-powered 3D garment generation from 2D clothing images.',
    overview: 'Researched approaches for 2D-to-3D garment reconstruction and selected BCNet. Worked with model training workflows in Google Colab and Docker, connected model outputs to the frontend, and developed a Three.js-enabled web interface for interactive visualization.',
    purpose: 'To bridge flat clothing imagery and interactive 3D, so a garment can be explored as an object instead of a single photograph.',
    role: [],
    roleSummary: 'I researched and evaluated 2D-to-3D garment reconstruction models, selecting BCNet for the project pipeline. I worked with model training and experimentation in Google Colab and Docker, comparing reconstruction outputs. I connected model output to the application and built interactive garment visualization with Three.js.',
    contributions: [
      {
        heading: 'Research & Model Evaluation',
        points: [
          'Researched different deep learning approaches for reconstructing 3D garments from 2D images.',
          'Explored and evaluated multiple model architectures and compared their reconstruction results.',
          'Investigated BCNet (Body- and Cloth-specific Network) and selected it as the foundation for the project’s garment reconstruction pipeline.',
        ],
      },
      {
        heading: 'Model Training & Experimentation',
        points: [
          'Worked with the model training and experimentation workflow using Google Colab.',
          'Experimented with training models in isolated Docker environments to improve reproducibility and make the training setup easier to share and configure.',
          'Evaluated model outputs to understand reconstruction quality and compare results across different approaches.',
        ],
      },
      {
        heading: 'Model Integration',
        points: [
          'Connected the model’s output with the web application.',
          'Worked on integrating the generated 3D garment models into the application’s visualization workflow.',
        ],
      },
      {
        heading: '3D Visualization & Frontend Development',
        points: [
          'Used Three.js to render reconstructed garment meshes in the browser.',
          'Wrote a Python function to transfer textures appropriately onto the 3D models.',
          'Developed interactive 3D visualization functionality, allowing users to view and interact with generated garment models.',
          'Built the supporting frontend interface for the reconstruction workflow.',
        ],
      },
    ],
    tech: ['Python', 'Deep Learning', 'BCNet', 'Google Colab', 'Docker', 'Three.js', 'JavaScript', 'MERN Stack', 'MongoDB', 'Express.js', 'React', 'Node.js'],
    flow: [
      ['Research & model selection', 'Evaluated reconstruction approaches and selected BCNet'],
      ['Model training', 'Worked with workflows in Google Colab and Docker'],
      ['Model integration', 'Connected model output to the frontend application'],
      ['Frontend & 3D visualization', 'Built the interface and interactive Three.js display'],
    ],
    recognition: '2nd Place — Final Year Project',
  },
  {
    id: 'krow8',
    name: 'Krow8',
    kind: 'Full-Stack Development · UI/UX Design · Independent Project',
    short: 'Independently developed full-stack website for a real clothing business.',
    overview: 'Krow8 was an independently developed full-stack project for a real business that previously had no website. The goal was to establish its online presence through a professional, conversion-focused website that made it easier for potential clients to explore the business and submit enquiries.',
    purpose: 'To create a professional online presence that communicates the business’s offerings and makes it easy for potential clients to enquire.',
    role: [],
    roleSummary: 'I independently owned the project from initial UI/UX design and asset creation to architectural decisions, frontend and backend development, and implementation. I also collaborated directly with the business owner, incorporating feedback throughout development.',
    contributions: [
      {
        heading: 'End-to-End Development',
        points: [
          'Independently handled the frontend and backend implementation.',
          'Made architectural and technical decisions throughout the project.',
          'Designed and developed the application around the business’s requirements.',
          'Created use case studies to document user needs and guide implementation.',
        ],
      },
      {
        heading: 'UI/UX & Asset Creation',
        points: [
          'Designed the user interface and user experience from scratch.',
          'Created and prepared visual assets tailored to the business.',
          'Added sound effects (SFX) to enhance the website experience.',
          'Focused on a cohesive experience that communicated the business’s offerings and encouraged client enquiries.',
        ],
      },
      {
        heading: 'Conversion-Focused Functionality',
        points: [
          'Implemented an enquiry flow designed to minimize friction for potential clients.',
          'Enabled visitors to contact the business without requiring account creation or unnecessary redirects.',
        ],
      },
      {
        heading: 'Client Collaboration',
        points: [
          'Worked directly with the business owner to gather requirements and feedback.',
          'Iteratively refined the implementation based on real stakeholder feedback.',
        ],
      },
      {
        heading: 'Quality Assurance',
        points: [
          'Performed QA testing to verify website functionality and identify issues during development.',
        ],
      },
    ],
    tech: ['React', 'JavaScript', 'UI/UX design', 'Asset creation'],
    techNote: 'Backend framework and database details were not specified.',
    flow: [
      ['Requirements', 'Business needs and owner feedback'],
      ['UI/UX & assets', 'Designed the experience and created visuals'],
      ['Full-stack build', 'Architecture, frontend, and backend'],
      ['Enquiry flow', 'Low-friction client contact'],
    ],
  },
];

export const stack: { group: string; items: string[] }[] = [
  { group: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'React Native', 'Three.js'] },
  { group: 'Backend', items: ['NestJS', 'Node.js', 'REST APIs'] },
  { group: 'Databases', items: ['PostgreSQL', 'MongoDB', 'SQL', 'Database design', 'Query optimization'] },
  { group: 'Creative & AI', items: ['AI model training', 'Cursor', 'Claude', 'Fuser'] },
  { group: 'Tools & workflow', items: ['GitHub', 'Jira', 'Swagger', 'Swagger documentation', 'VS Code'] },
  { group: 'How I work', items: ['Architectural thinking', 'Design decision-making', 'Product thinking', 'Client communication', 'Technical troubleshooting', 'Creative problem solving', 'Technical decision-making', 'Cross-team collaboration'] },
];
