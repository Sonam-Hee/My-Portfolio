// All site content lives here. Edit this file to update the portfolio.
// Content is sourced from the resume (public/Sonam_Yadav_Resume.pdf).

export const profile = {
  name: 'Sonam Yadav',
  title: 'Backend-Focused Full Stack Developer',
  location: 'Indore, Madhya Pradesh',
  email: 'sonamy683@gmail.com',
  linkedin: 'https://www.linkedin.com/in/sonam-yadav-b61a4a206',
  // Add a GitHub URL here to show it across the site, e.g. 'https://github.com/username'
  github: '',
  resume: '/Sonam_Yadav_Resume.pdf',
  resumeFileName: 'Sonam_Yadav_Resume.pdf',
  photo: '/profile.webp',
  photoSmall: '/profile-sm.webp',
  intro:
    'I build REST and GraphQL APIs and SaaS platforms with Node.js, NestJS, and TypeScript, and the React and Next.js dashboards that sit on top of them, delivering features from database to UI.',
};

export const about = {
  paragraphs: [
    'I’m a full stack developer with 2 years of experience, working primarily on the backend. At TechInfini Solutions, I build and maintain Node.js services for client products across e-commerce, hospitality, and education.',
    'Most of my work sits where data, security, and integrations meet: designing PostgreSQL and MySQL schemas with Prisma, implementing authentication and access control with AWS Cognito, OAuth, and RBAC, and wiring up event-driven messaging with Redis Streams. I also integrate third-party platforms such as Shopify, Channex, and Claude’s LLM API.',
    'On the frontend, I build React.js and Next.js dashboards against the APIs I write, which lets me own a feature end to end.',
  ],
  highlights: [
    { value: '2', label: 'Years of experience' },
    { value: '4', label: 'Platforms built' },
    { value: '8.56', label: 'B.Tech CGPA' },
  ],
  interests: [
    'API design (REST & GraphQL)',
    'Database design & multi-tenancy',
    'Authentication & access control',
    'Event-driven systems',
    'Third-party & LLM integrations',
  ],
};

export const skills = [
  {
    category: 'Backend',
    icon: 'server',
    items: [
      'Node.js',
      'Express.js',
      'NestJS',
      'RESTful APIs',
      'GraphQL',
      'Microservices',
      'Redis Streams (Outbox Pattern)',
      'AWS Cognito',
      'OAuth',
      'RBAC',
      'Zod Validation',
      'Rate Limiting',
      'Caching',
    ],
  },
  {
    category: 'Databases & ORM',
    icon: 'database',
    items: [
      'PostgreSQL (Row-Level Security)',
      'MySQL',
      'MongoDB',
      'Prisma',
      'Database Design',
      'Query Optimization',
    ],
  },
  {
    category: 'Frontend',
    icon: 'layout',
    items: ['React.js', 'Next.js', 'Redux', 'TanStack Query', 'Tailwind CSS', 'Bootstrap'],
  },
  {
    category: 'Languages',
    icon: 'code',
    items: ['JavaScript', 'TypeScript', 'HTML', 'CSS'],
  },
  {
    category: 'Tools & Platforms',
    icon: 'wrench',
    items: [
      'Git',
      'GitHub',
      'GitLab',
      'Docker',
      'Docker Compose',
      'Postman',
      'Vitest',
      'AWS S3',
      'Shopify',
      'Nodemailer',
      'Multer',
    ],
  },
  {
    category: 'Other',
    icon: 'sparkles',
    items: [
      'Third-Party API Integration',
      'LLM API Integration (Claude)',
      'Performance Optimization',
      'Debugging',
    ],
  },
];

export const experience = [
  {
    role: 'Associate Software Developer',
    company: 'TechInfini Solutions Pvt. Ltd.',
    location: 'Indore',
    period: 'Dec 2024 – Present',
    points: [
      'Build and maintain Node.js backends (Express.js, NestJS, TypeScript) exposing REST and GraphQL APIs for client products in e-commerce, hospitality, and education.',
      'Design relational schemas and service architectures on PostgreSQL and MySQL, using Prisma as the ORM on NestJS projects.',
      'Integrate third-party APIs, including Shopify, and extend existing Shopify-based applications.',
      'Build React.js and Next.js dashboards against these APIs, delivering features from database to UI.',
      'Triage and fix production issues alongside QA; maintain Git branching, merge, and code-review workflows.',
      'Created a reusable Node.js CLI boilerplate for scaffolding new backend projects.',
    ],
  },
];

// `live` opens the project's site in a new tab; add `github` to also show a Code link.
export const projects = [
  {
    name: 'Hart PMS (HotelWala)',
    tagline: 'Hotel Management SaaS: PMS, POS & Channel Manager',
    period: 'Sep 2026 – Present',
    points: [
      'Contribute to the central platform that manages hotel registrations, subscriptions, service plans, and users, secured with PostgreSQL Row-Level Security.',
      'Work on the Channel Manager service that keeps room rates, availability, and reservations in sync between the PMS and OTAs through Channex.',
    ],
    tech: [
      'NestJS',
      'TypeScript',
      'Prisma',
      'PostgreSQL',
      'Redis Streams',
      'Zod',
      'Vitest',
      'React.js',
      'Vite',
      'TanStack Query',
      'Docker Compose',
    ],
    github: '',
    live: 'https://hartpms.in/',
  },
  {
    name: 'Prepex',
    tagline: 'AI-Based Personalised Learning Platform',
    period: 'Apr 2026 – Aug 2026',
    points: [
      'Architected the application from scratch, turning requirements into the project structure, a Node.js/Express.js microservices backend, and database schemas.',
      'Built Next.js student and admin dashboards and integrated Claude Sonnet (LLM API) for personalised study planning and exam preparation.',
    ],
    tech: ['Node.js', 'Express.js', 'Microservices', 'Next.js', 'Claude API'],
    github: '',
    live: 'https://app.prepex.io/start',
  },
  {
    name: 'Groov',
    tagline: 'Custom Insoles Platform',
    period: 'Nov 2025 – Mar 2026',
    points: [
      'Built the Node.js/Express.js REST APIs behind the customer app and admin dashboard, covering enterprise workflows, player management, foot scan records, and order processing.',
      'Integrated AWS Cognito for authentication and authorization and Shopify APIs for order operations; managed MySQL schemas and maintained the React.js admin dashboard.',
    ],
    tech: ['Node.js', 'Express.js', 'AWS Cognito', 'Shopify API', 'MySQL', 'React.js'],
    github: '',
    live: 'https://groov.me/',
  },
  {
    name: 'Knowledge Box',
    tagline: 'Education Management Platform',
    period: 'Feb 2025 – Sep 2025',
    points: [
      'Built Node.js REST APIs for student enrollment, staff management, and academic workflows, with role-based access for administrators, teachers, and parents.',
      'Designed PostgreSQL schemas for students, assignments, homework, and attendance; implemented email and file-upload workflows with Nodemailer and Multer.',
    ],
    tech: ['Node.js', 'PostgreSQL', 'RBAC', 'Nodemailer', 'Multer'],
    github: '',
    live: 'https://www.celpip.ca/centre/knowledge-box-education-services/',
  },
];

export const education = [
  {
    degree: 'B.Tech, Computer Science Engineering',
    institution: 'Prestige Institute of Engineering Management and Research, Indore',
    period: 'Jul 2020 – Jun 2024',
    score: 'CGPA: 8.56 / 10',
  },
];

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];
