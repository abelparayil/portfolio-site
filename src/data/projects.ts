import type { Project, Venture } from './types';

export const otherProjects: Project[] = [
  {
    name: 'E-commerce app',
    summary: 'Full-stack store with auth, product browsing and a persistent cart.',
    stack: ['Next.js', 'TypeScript', 'Redux', 'Express', 'Prisma', 'PostgreSQL (Neon)'],
    repo: { label: 'Code', href: 'https://github.com/abelparayil/e-commerce-assignment', external: true },
  },
  {
    name: 'Text-with-chai',
    summary: 'Real-time chat with one-on-one and group conversations.',
    stack: ['React', 'Chakra UI', 'Node.js', 'Express', 'MongoDB', 'Socket.io'],
    repo: { label: 'Code', href: 'https://github.com/abelparayil/Text-with-chai', external: true },
  },
];

// To add a public link or screenshots later, set `link` / `screenshots` here —
// the Relo section renders them automatically when present.
export const relo: Venture = {
  name: 'Relo',
  role: 'Founder & sole engineer',
  status: 'In development',
  summary:
    'Relo is a nurse scheduling and shift handover platform for hospitals and clinics. I’m building it end to end — product, design, code and infrastructure.',
  built: [
    'NestJS and PostgreSQL backend — multi-tenant, CQRS, 40+ feature modules',
    'Web app and admin console',
    'Expo mobile app',
    'Landing site and infrastructure',
  ],
  engineering: [
    'Constraint-based shift generation',
    'JWT access and refresh tokens with role-based access control and rate limiting',
    'Sentry and Pino for error tracking and structured logging',
    'Dockerized local development',
  ],
};
