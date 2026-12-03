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
    'PPLIO is a SaaS work-management and productivity platform — projects, boards, time tracking and team insights — delivered as a web app, an Angular SPA, an Electron desktop client and Azure Functions services on shared .NET libraries. I work across all of it, and these are features I built end to end.',
  highlights: [
    {
      title: 'Workspace migration & import',
      body: 'Importers that move a team’s projects, boards and work items in from Jira, ClickUp, Linear, Zoho and YouTrack, by API or CSV — with column and board-type mapping, Scrum vs Kanban detection, parent and epic linking, user matching, pause and resume, and progress emails.',
    },
    {
      title: 'Workflow automation engine',
      body: 'A rule builder UI with new triggers, email actions with token interpolation, monthly run limits with usage metering, and history purging.',
    },
    {
      title: 'Time claims',
      body: 'Employees claim untracked work time and managers review and decide. Built through every layer: SQL schema and procedures, domain rules, API, the Angular timeline and approvals UI, desktop-client notifications, emails, CSV reports, and its effect on utilization and focus scoring.',
    },
    {
      title: 'Self-serve lifecycle',
      body: 'Organisation lifecycle phases, trial and plan activation, and grace-period reminders that let teams sign up and upgrade on their own.',
    },
    {
      title: 'Performance & platform',
      body: 'Faster board loading through team and sprint filtering and indexing, search by item number or imported key, and running releases across five repositories.',
    },
  ],
  foundations: [
    'REST APIs across 30+ controllers on ASP.NET Core with CQRS (MediatR)',
    '150+ T-SQL stored procedures for reporting, insights and bulk operations',
    'Redis caching through a custom MediatR pipeline behaviour',
    'Real-time notifications and activity timelines with Azure SignalR',
    'Azure AD (Entra ID) authentication with role-, subscription- and product-based authorization',
    'A Manifest V3 browser extension for Chrome and Firefox with idle detection and in-memory caching',
  ],
  tools: {
    blurb: 'Small browser tools I built to speed up the team’s debugging and API work.',
    items: [
      tool('MSSQL Statistics Aggregator', 'MSSQL-Statistics-Aggregator'),
      tool('API Request Creator', 'PPLIO-API-Request-Creator'),
      tool('API Payload Decoder & Verifier', 'PPLIO-API-Payload-Decoder-Verifier'),
      tool('Encrypted Storage Decryptor', 'PPLIO-Encrypted-Storage-Data-Decryptor'),
    ],
  },
};
