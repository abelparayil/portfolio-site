import type { Role } from './types';

const tool = (label: string, repo: string) => ({
  label,
  href: `https://abelparayil.github.io/${repo}/`,
  external: true,
});

export const pplio: Role = {
  company: 'PPLIO',
  title: 'Associate Full Stack Developer',
  period: 'Aug 2024 – Present',
  location: 'Remote',
  intro:
    'PPLIO is a work-management platform: a web app, an Electron desktop client and Azure services on shared .NET libraries. I built these features end to end.',
  features: {
    migration: {
      title: 'Workspace migration and import',
      body: 'Brings a team’s projects, boards and work items across by API or CSV, matching columns, board types, epics and people. Imports can pause and resume.',
    },
    automation: {
      title: 'Workflow automation',
      body: 'A rule builder with new triggers, email actions, monthly run limits and usage metering.',
    },
    timeClaims: {
      title: 'Time claims',
      body: 'People claim untracked work time and managers decide. Try it.',
    },
    lifecycle: {
      title: 'Self-serve lifecycle',
      body: 'Organisation phases, trial and plan activation, and grace-period reminders, so teams can sign up and upgrade on their own.',
    },
  },
  numbers: [
    { value: '30+', label: 'API controllers' },
    { value: '150+', label: 'SQL stored procedures' },
    { value: '5', label: 'repositories released across' },
  ],
  foundations: [
    'REST APIs on ASP.NET Core with CQRS through MediatR',
    'Redis caching in a custom MediatR pipeline behaviour',
    'Real-time notifications and timelines on Azure SignalR',
    'Entra ID sign-in with role, subscription and product authorization',
    'Manifest V3 browser extension for Chrome and Firefox',
    'Faster board loading through team and sprint filtering and indexing',
  ],
  tools: [
    tool('MSSQL Statistics Aggregator', 'MSSQL-Statistics-Aggregator'),
    tool('API Request Creator', 'PPLIO-API-Request-Creator'),
    tool('Payload Decoder and Verifier', 'PPLIO-API-Payload-Decoder-Verifier'),
    tool('Encrypted Storage Decryptor', 'PPLIO-Encrypted-Storage-Data-Decryptor'),
  ],
};
