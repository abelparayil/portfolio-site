import type { Run } from '../data/incidentiq-runs.ts';

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Evidence list. Cited items are outlined; those the selected cause cites are filled. */
export const renderEvidence = (run: Run, selected: number) =>
  run.evidence
    .map((title, i) => {
      const cited = run.causes.some((c) => c.cites.includes(i));
      const active = run.causes[selected]?.cites.includes(i);
      return `<li class="${cited ? 'c' : ''}${active ? ' h' : ''}">${escape(title)}</li>`;
    })
    .join('');

export const renderSearches = (run: Run) =>
  run.searches
    .map(
      (s, i) =>
        `<div><span class="lab">${i ? 'Past incident search' : 'Runbook search'}</span><br><q>${escape(s.query)}</q><br>${s.found} found in ${s.ms} ms</div>`,
    )
    .join('');

export const renderReport = (run: Run, selected: number) =>
  run.causes.length
    ? `<h4>Possible causes, in ${run.seconds} seconds</h4>${run.causes.map((c, i) => `<button type="button" class="cause" data-h="${i}" aria-pressed="${i === selected}"><b>${escape(c.title)}</b>${escape(c.why)}</button>`).join('')}`
    : `<h4>Not enough evidence, in ${run.seconds} seconds</h4><p class="abstain">None of the evidence matches this error, so the report suggests no cause. It asks for:</p><p>detailed logs or stack traces for QZX-999, the real service name, and metrics tied to status X7.</p>`;
