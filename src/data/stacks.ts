export type Art = 'win' | 'ui' | 'api' | 'graph' | 'ai' | 'db';

export interface Layer {
  name: string;
  detail: string;
  art: Art;
}

/** The hero stack: each product, from what people see down to the data. Exactly five layers each. */
export const stacks: { name: string; layers: Layer[] }[] = [
  {
    name: 'Time claims at PPLIO',
    layers: [
      { name: 'Desktop client', detail: 'Notifications in the Electron desktop client.', art: 'win' },
      {
        name: 'Angular UI',
        detail: 'The timeline where people claim time, and the approvals screen.',
        art: 'ui',
      },
      { name: 'REST API', detail: 'ASP.NET Core endpoints, with CQRS through MediatR.', art: 'api' },
      { name: 'Domain rules', detail: 'What counts as claimable time, and who decides.', art: 'graph' },
      {
        name: 'SQL Server',
        detail: 'The schema and stored procedures underneath, plus CSV reports.',
        art: 'db',
      },
    ],
  },
  {
    name: 'Relo',
    layers: [
      { name: 'Mobile app', detail: 'An Expo app for staff on shift.', art: 'win' },
      { name: 'Web and admin', detail: 'The web app and a separate admin console.', art: 'ui' },
      { name: 'NestJS API', detail: '40+ feature modules, with CQRS.', art: 'api' },
      { name: 'Shift generation', detail: 'Builds rosters from constraints.', art: 'graph' },
      { name: 'PostgreSQL', detail: 'Multi-tenant data for hospitals and clinics.', art: 'db' },
    ],
  },
  {
    name: 'IncidentIQ',
    layers: [
      { name: 'React UI', detail: 'Submit a log, read the report and open its evidence.', art: 'ui' },
      {
        name: 'Flask API',
        detail: 'Validated JSON routes, an access code and a daily run limit.',
        art: 'api',
      },
      {
        name: 'LangGraph',
        detail: 'Fixed steps: choose searches, run them, write the report.',
        art: 'graph',
      },
      { name: 'Gemini', detail: 'Chat for the report, embeddings for search.', art: 'ai' },
      { name: 'pgvector', detail: 'PostgreSQL holds incidents, runbooks and their vectors.', art: 'db' },
    ],
  },
];
