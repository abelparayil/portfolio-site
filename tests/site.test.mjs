import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, globSync } from 'node:fs';

// --- helpers: everything is checked against the built site in dist/ ---
const html = readFileSync('dist/index.html', 'utf8');

const text = html
  .replace(/<head[\s\S]*?<\/head>/gi, ' ')
  .replace(/<style[\s\S]*?<\/style>/gi, ' ')
  .replace(/<script[\s\S]*?<\/script>/gi, ' ')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/&quot;/g, '"').replace(/&#39;/g, "'")
  .replace(/\s+/g, ' ');

const css = [
  ...globSync('dist/**/*.css').map((f) => readFileSync(f, 'utf8')),
  ...[...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map((m) => m[1]),
].join('\n');

// --- Task 1 ---
test('head', () => {
  assert.match(html, /<title>Abel Abraham — Full-stack engineer<\/title>/);
  assert.match(html, /<meta name="description" content="[^"]{50,160}"/);
  assert.match(html, /<html lang="en"/);
});

test('zero client JS', () => assert.equal(globSync('dist/**/*.js').length, 0));

test('tokens', () => {
  for (const v of ['#faf9f7', '#1a1a1a', '#e6e3de', '#9a958d']) assert.ok(css.includes(v), v);
  assert.match(css, /prefers-color-scheme:\s*dark/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(css, /overflow-wrap:\s*anywhere/);
});

test('never on the site', () => {
  for (const bad of [/PHONE_REMOVED/, /PPLIO \d{2,}/, /#\d{3}\b/, /dev\.azure\.com/, /@pplio\.com/,
       /abelparayil\.co\b/, /simple-proxy/i, /100DaysOfCode/i, /medicshift\.(com|io|app)/i, /\d[\d,]* PRs?\b/])
    assert.doesNotMatch(text, bad, `found ${bad}`);
});

// --- Task 2 ---
test('hero + contact links', () => {
  assert.match(html, /<h1[^>]*>Abel Abraham<\/h1>/);
  for (const h of ['/Abel_Abraham_Resume.pdf', 'https://github.com/abelparayil',
       'https://www.linkedin.com/in/abel-abraham-b93b61142/', 'mailto:abelabr321@gmail.com'])
    assert.ok(html.includes(`href="${h}"`), h);
  assert.ok(existsSync('dist/Abel_Abraham_Resume.pdf'));
});

test('external links are safe', () => {
  for (const a of html.match(/<a [^>]*target="_blank"[^>]*>/g) ?? [])
    assert.match(a, /rel="noopener noreferrer"/);
});

// --- Task 3 ---
test('PPLIO experience', () => {
  assert.match(text, /Associate Full Stack Developer/);
  assert.match(text, /Aug 2024 – Present/);
  for (const t of ['Workspace migration & import', 'Workflow automation engine', 'Time claims',
       'Self-serve lifecycle', 'Performance & platform']) assert.ok(text.includes(t), t);
  for (const t of ['Jira', 'ClickUp', 'Linear', 'Zoho', 'YouTrack', 'SignalR', 'Entra ID', 'Manifest V3']) assert.ok(text.includes(t), t);
  for (const r of ['MSSQL-Statistics-Aggregator', 'PPLIO-API-Request-Creator',
       'PPLIO-API-Payload-Decoder-Verifier', 'PPLIO-Encrypted-Storage-Data-Decryptor'])
    assert.ok(html.includes(`https://abelparayil.github.io/${r}/`), r);
});

// --- Task 4 ---
test('Relo', () => {
  const i = (s) => text.indexOf(s);
  assert.ok(i('Associate Full Stack Developer') < i('Relo'), 'PPLIO before Relo');
  assert.match(text, /Founder & sole engineer/);
  assert.match(text, /In development/);
  assert.match(text, /nurse scheduling/i);
  assert.match(html, /<svg[^>]*role="img"[^>]*aria-label="Relo architecture/);
  const end = text.indexOf('More projects');
  const reloText = text.slice(text.indexOf('Currently building'), end === -1 ? undefined : end);
  assert.doesNotMatch(reloText, /customers|users rely|launched|live in/i);
});

// --- Task 5 ---
test('projects, skills, education + order', () => {
  for (const h of ['https://github.com/abelparayil/e-commerce-assignment', 'https://github.com/abelparayil/Text-with-chai'])
    assert.ok(html.includes(`href="${h}"`), h);
  assert.match(text, /Vellore Institute of Technology/);
  const order = ['Experience', 'Currently building', 'More projects', 'Skills', 'Education', 'Get in touch'];
  const idx = order.map((s) => text.indexOf(s));
  assert.ok(idx.every((v, k) => v > -1 && (k === 0 || v > idx[k - 1])), JSON.stringify(idx));
});
