import type { IncidentIq, Project, Relo } from './types';

export const relo: Relo = {
  name: 'Relo',
  status: 'In development',
  summary:
    'Nurse scheduling and shift handover for hospitals and clinics. I’m the founder and sole engineer, building the product, design, code and infrastructure.',
  built: [
    'NestJS and PostgreSQL backend: multi-tenant, CQRS, 40+ feature modules',
    'Web app, admin console and an Expo mobile app',
    'Constraint-based shift generation',
    'JWT access and refresh tokens, role-based access, rate limiting',
    'Sentry and Pino for errors and structured logs',
  ],
};

export const incidentIq: IncidentIq = {
  name: 'IncidentIQ',
  status: 'Live prototype',
  summary:
    'An AI incident investigator in Python. Paste an error log and it searches runbooks and past incidents, then suggests causes with citations. When nothing matches, it says so.',
  facts: [
    {
      title: 'The server checks every citation',
      body: 'The model can only cite evidence by id. Unknown ids are rejected and excerpts come from the database.',
    },
    {
      title: 'A bounded workflow',
      body: 'LangGraph runs fixed steps with two read-only search tools and no loops, so a run always ends.',
    },
    {
      title: 'Tested and evaluated',
      body: '38 backend tests and a 12-case evaluation, with failures and limits written up in the repo.',
    },
  ],
  stack: ['Python', 'Flask', 'LangGraph', 'Gemini', 'PostgreSQL with pgvector', 'SQLAlchemy', 'Pydantic', 'React', 'TypeScript', 'Docker'],
  hosting: 'Hosted on Render and Neon.',
  repo: { label: 'View the code', href: 'https://github.com/abelparayil/IncidentIQ', external: true },
  // Never put the access code here: anyone holding it can add data and use up the daily runs.
  demo: { label: 'Open the live app', href: 'https://incidentiq-s1z4.onrender.com', external: true },
};

export const otherProjects: Project[] = [
  {
    name: 'E-commerce app',
    summary: 'Full-stack store with auth, product browsing and a persistent cart.',
    stack: ['Next.js', 'TypeScript', 'Redux', 'Express', 'Prisma', 'PostgreSQL'],
    repo: { label: 'View the code', href: 'https://github.com/abelparayil/e-commerce-assignment', external: true },
  },
  {
    name: 'Text-with-chai',
    summary: 'Real-time chat with one-on-one and group conversations.',
    stack: ['React', 'Chakra UI', 'Node.js', 'Express', 'MongoDB', 'Socket.io'],
    repo: { label: 'View the code', href: 'https://github.com/abelparayil/Text-with-chai', external: true },
  },
];
