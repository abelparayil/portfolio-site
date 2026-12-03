// Resume-only copy: shorter versions of what the site says, so it fits on one page.
// Everything else on the resume (links, Relo, projects, skills, education) comes from the site's own data files.

export const resume = {
  headline: 'Software Engineer',
  summary:
    'Full-stack engineer building production SaaS with ASP.NET Core, Angular and SQL Server. I own features end to end — schema, procedures, APIs, UI and the desktop client — and I’m building Relo, a nurse-scheduling product, on my own.',
  pplioBullets: [
    '<b>Workspace migration & import:</b> built importers that bring projects, boards and work items in from Jira, ClickUp, Linear, Zoho and YouTrack (API and CSV), with board-type detection, parent/epic linking, user matching and pause/resume.',
    '<b>Workflow automation engine:</b> rule builder UI, new triggers, email actions with token interpolation, monthly run limits and usage metering.',
    '<b>Time claims:</b> shipped a claim-and-approve feature across every layer — SQL schema and procedures, domain rules, API, Angular UI, desktop-client notifications, emails and CSV reports.',
    '<b>Self-serve lifecycle:</b> organisation lifecycle phases, trial and plan activation, grace-period reminders.',
    'REST APIs across 30+ controllers with CQRS (MediatR); 150+ T-SQL stored procedures for reporting and bulk operations; Redis caching via a custom MediatR pipeline behaviour.',
    'Real-time notifications with Azure SignalR; Azure AD (Entra ID) auth with role-, subscription- and product-based authorization; a Manifest V3 browser extension for Chrome and Firefox.',
    'Improved board load speed with team/sprint filtering and indexing; ran releases across five repositories; built internal browser tools for API and data debugging.',
  ],
};
