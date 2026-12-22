export interface Run {
  name: string;
  seconds: number;
  log: string;
  evidence: string[];
  /** Runbook search first, past-incident search second. */
  searches: { query: string; found: number; ms: number }[];
  /** `cites` are positions in `evidence`. No causes means the run abstained. */
  causes: { title: string; why: string; cites: number[] }[];
}

// Recorded Gemini runs on synthetic data, shortened, from backend/seeds/reports.json in the IncidentIQ repo.
const KB = {
  sql: 'KB-01: SQL timeout triage',
  http: 'KB-02: HTTP dependency failures',
  react: 'KB-04: React frontend API troubleshooting',
  migration: 'KB-05: Database migration checklist',
  jobs: 'KB-06: Background processing and duplicate delivery',
};

export const runs: Run[] = [
  {
    name: 'Database timeout',
    seconds: 3.1,
    log: [
      '2026-01-10T10:02:01Z ERROR service=OrderService env=staging',
      'GET /api/orders returned 500',
      'System.Data.SqlClient.SqlException: Execution Timeout Expired.',
      'request_id=demo-001 elapsed_ms=30014',
    ].join('\n'),
    evidence: [
      KB.sql,
      KB.migration,
      KB.http,
      KB.jobs,
      'INC-0019: Order query timeout',
      'INC-0020: Connection pool exhaustion',
    ],
    searches: [
      { query: 'SqlException Execution Timeout Expired', found: 4, ms: 408 },
      { query: 'SqlException Execution Timeout Expired', found: 2, ms: 5 },
    ],
    causes: [
      {
        title: 'Slow database query due to missing index',
        why: 'A past incident matched the exact timeout symptom on GET /api/orders, caused by a missing index.',
        cites: [0, 4],
      },
      {
        title: 'Database connection pool exhaustion',
        why: 'Timeouts can occur under load, or if connections are not disposed in error paths.',
        cites: [0, 5],
      },
    ],
  },
  {
    name: 'Missing column',
    seconds: 3.5,
    log: [
      '2026-01-11T12:00:00Z ERROR service=OrderService env=staging',
      'POST /api/orders failed following simulated deployment',
      'PostgreSQL error 42703: column "order_reference" does not exist',
      'request_id=demo-002',
    ].join('\n'),
    evidence: [KB.migration, KB.jobs, KB.sql, KB.http, 'INC-0024: Missing database column'],
    searches: [
      {
        query: 'PostgreSQL error 42703 column order_reference does not exist OrderService',
        found: 4,
        ms: 418,
      },
      { query: 'PostgreSQL error 42703 order_reference does not exist', found: 1, ms: 20 },
    ],
    causes: [
      {
        title: 'Schema migration not applied in staging',
        why: 'Closely matches a past incident where a required migration had not run on the target database.',
        cites: [0, 4],
      },
      {
        title: 'Connected to the wrong database target',
        why: 'The app may point at an outdated database where migrations have not been applied.',
        cites: [0],
      },
    ],
  },
  {
    name: 'Unknown error',
    seconds: 5.1,
    log: [
      '2026-01-12T09:00:00Z ERROR service=UnknownService',
      'Subsystem QZX-999 reported status X7. No other details available.',
    ].join('\n'),
    evidence: [KB.migration, KB.jobs, KB.http, KB.react],
    searches: [
      { query: 'Subsystem QZX-999 reported status X7', found: 4, ms: 727 },
      { query: 'Subsystem QZX-999 status X7', found: 0, ms: 11 },
    ],
    causes: [],
  },
];
