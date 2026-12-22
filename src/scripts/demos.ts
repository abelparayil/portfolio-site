import { stacks } from '../data/stacks.ts';
import { runs } from '../data/incidentiq-runs.ts';
import { renderStack } from '../lib/stack.ts';
import { renderEvidence, renderReport, renderSearches } from '../lib/report.ts';
import { makeRoster, renderRoster } from '../lib/roster.ts';

const $ = (id: string) => document.getElementById(id)!;
const pressed = (group: HTMLElement, index: number) =>
  [...group.children].forEach((b, i) => b.setAttribute('aria-pressed', String(i === index)));
/** Calls `run` with the number in data-<key> of whatever was clicked inside `root`. */
const onPick = (root: HTMLElement, key: string, run: (value: number) => void) =>
  root.addEventListener('click', (e) => {
    const hit = (e.target as Element).closest<HTMLElement>(`[data-${key}]`);
    if (hit) run(Number(hit.dataset[key]));
  });

// Layer stack
let project = 0;
let layer = 4;
const describeLayer = () => {
  $('say').textContent = stacks[project].layers[layer].detail;
};
onPick($('proj'), 'p', (p) => {
  project = p;
  pressed($('proj'), p);
  $('stage').innerHTML = renderStack(stacks[p].name, stacks[p].layers, layer);
  describeLayer();
});
onPick($('stage'), 'i', (i) => {
  layer = i;
  // Update in place so the plates slide, and keyboard focus stays put.
  $('stage')
    .querySelectorAll<HTMLElement>('[data-i]')
    .forEach((el) => {
      const on = Number(el.dataset.i) === i;
      if (el instanceof HTMLButtonElement) el.setAttribute('aria-pressed', String(on));
      else el.classList.toggle('on', on);
    });
  describeLayer();
});

// Time claim
const claimSteps = [
  { style: '', label: 'Gap', action: 'Claim the gap', status: '1.5 hours untracked' },
  { style: 'p', label: 'Pending', action: 'Approve as manager', status: 'Claim sent for a decision' },
  { style: 'k', label: 'Approved', action: 'Start again', status: '1.5 hours added to the day' },
];
let claim = 0;
$('claim').addEventListener('click', () => {
  claim = (claim + 1) % claimSteps.length;
  const step = claimSteps[claim];
  $('gap').className = `gap ${step.style}`;
  $('gap').textContent = step.label;
  $('claim').textContent = step.action;
  $('cs').textContent = step.status;
});

// Shift roster
$('gen').addEventListener('click', () => {
  $('ros').innerHTML = renderRoster(makeRoster());
  $('rs').textContent = 'New week generated. D day, E evening, N night';
});

// IncidentIQ
const calm = matchMedia('(prefers-reduced-motion: reduce)');
let current = 0;
let timers: number[] = [];
onPick($('cases'), 'c', (c) => {
  current = c;
  const run = runs[c];
  pressed($('cases'), c);
  $('log').textContent = run.log;
  $('ev').innerHTML = renderEvidence(run, 0);
  $('tr').innerHTML = renderSearches(run);
  $('rep').innerHTML = renderReport(run, 0);
  // Replay the order it really runs in: search, evidence, report.
  timers.forEach(clearTimeout);
  timers = [];
  [$('tr'), $('ev').parentElement!, $('rep')].forEach((part, i) => {
    part.classList.toggle('wait', !calm.matches);
    timers.push(window.setTimeout(() => part.classList.remove('wait'), 350 + i * 550));
  });
});
onPick($('rep'), 'h', (h) => {
  $('ev').innerHTML = renderEvidence(runs[current], h);
  $('rep')
    .querySelectorAll('.cause')
    .forEach((b, i) => b.setAttribute('aria-pressed', String(i === h)));
});
