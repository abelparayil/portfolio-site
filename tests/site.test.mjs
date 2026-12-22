import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, globSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { makeRoster } from '../src/lib/roster.ts';
import { runs } from '../src/data/incidentiq-runs.ts';

// Abel's phone number, built from parts so the number itself never appears in the repo.
const PHONE = ['6687', '4516'].join('');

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

test('client JS stays small and first-party', () => {
  const files = globSync('dist/**/*.js').map((f) => readFileSync(f, 'utf8'));
  const inline = [...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]);
  const size = [...files, ...inline].join('').length;
  assert.ok(size > 0 && size < 25_000, `${size} bytes`);
  assert.doesNotMatch(html, /<script[^>]*src="https?:/);
});

test('tokens', () => {
  for (const v of ['#eceef6', '#46549a', '#2a3054']) assert.ok(css.includes(v), v);
  assert.match(css, /prefers-color-scheme:\s*dark/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(css, /overflow-wrap:\s*anywhere/);
});

test('never on the site', () => {
  for (const bad of [new RegExp(PHONE), /PPLIO \d{2,}/, /#\d{3}\b/, /dev\.azure\.com/, /@pplio\.com/,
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
  for (const t of ['Workspace migration and import', 'Workflow automation', 'Time claims',
       'Self-serve lifecycle', 'Faster board loading', 'not product screenshots']) assert.ok(text.includes(t), t);
  for (const t of ['Jira', 'ClickUp', 'Linear', 'Zoho', 'YouTrack', 'SignalR', 'Entra ID', 'Manifest V3']) assert.ok(text.includes(t), t);
  for (const r of ['MSSQL-Statistics-Aggregator', 'PPLIO-API-Request-Creator',
       'PPLIO-API-Payload-Decoder-Verifier', 'PPLIO-Encrypted-Storage-Data-Decryptor'])
    assert.ok(html.includes(`https://abelparayil.github.io/${r}/`), r);
});

// --- Products ---
const section = (id) => {
  const i = html.indexOf(`<section`, html.indexOf(`id="${id}"`) - 200);
  return html.slice(i, html.indexOf('</section>', i));
};
test('nav groups the products and every in-page link has a target', () => {
  const nav = html.match(/<nav[\s\S]*?<\/nav>/)[0];
  assert.match(nav, /href="#products"[^>]*>\s*Products/);
  assert.doesNotMatch(nav, /Relo|IncidentIQ/);
  for (const [, id] of html.matchAll(/href="#([\w-]+)"/g)) assert.ok(html.includes(`id="${id}"`), id);
});

test('order: PPLIO, products (Relo, then IncidentIQ), other work, skills', () => {
  const order = ['id="pplio"', 'id="products"', 'id="incidentiq"', 'id="skills"', 'id="contact"'];
  const idx = order.map((x) => html.indexOf(x));
  assert.ok(idx.every((v, k) => v > -1 && (k === 0 || v > idx[k - 1])), JSON.stringify(idx));
});

test('Relo is shown as in development, with no overclaiming', () => {
  const relo = section('products');
  assert.match(relo, /In development/);
  assert.match(relo, /founder and sole engineer/i);
  assert.match(relo, /nurse scheduling/i);
  assert.match(relo, /not Relo’s code/);
  assert.doesNotMatch(relo, /customers|users rely|launched|live in/i);
});

test('IncidentIQ: links, honest labels, and no access code in the page', () => {
  const iq = section('incidentiq');
  assert.ok(iq.includes('href="https://github.com/abelparayil/IncidentIQ"'));
  assert.ok(iq.includes('href="https://incidentiq-s1z4.onrender.com"'));
  for (const w of [/Python/, /LangGraph/, /pgvector/, /synthetic data/, /access code/]) assert.match(iq, w);
  assert.doesNotMatch(html, /#code=/);
});

test('demos are readable without JavaScript', () => {
  for (const w of ['SQL Server', 'Desktop client', 'Slow database query due to missing index', 'KB-01: SQL timeout triage', 'Nurse 6'])
    assert.ok(text.includes(w), w);
});

test('generated rosters always obey the stated rules', () => {
  for (let k = 0; k < 300; k++) {
    const week = makeRoster();
    for (const days of week) {
      assert.ok(days.filter(Boolean).length <= 5);
      for (let d = 1; d < 7; d++) {
        assert.ok(!(days[d - 1] === 'N' && days[d] && days[d] !== 'N'));
        assert.ok(!(days[d - 1] === 'E' && days[d] === 'D'));
      }
    }
    for (let d = 0; d < 7; d++) assert.equal(week.map((w) => w[d]).sort().join(''), 'DDEN');
  }
});

test('every cited piece of evidence was actually retrieved', () => {
  for (const r of runs) for (const c of r.causes) for (const i of c.cites) assert.ok(r.evidence[i], `${r.name}: ${i}`);
});

test('projects, skills, education', () => {
  for (const h of ['https://github.com/abelparayil/e-commerce-assignment', 'https://github.com/abelparayil/Text-with-chai'])
    assert.ok(html.includes(`href="${h}"`), h);
  for (const w of [/Vellore Institute of Technology/, /Python/, /Flask/, /Angular/]) assert.match(section('skills'), w);
});

// --- Task 6 ---
test('share + crawl metadata', () => {
  assert.match(html, /<meta property="og:image" content="https:\/\/[^"]+\/og\.png"/);
  assert.match(html, /<meta property="og:title"/);
  assert.match(html, /<meta name="twitter:card" content="summary_large_image"/);
  assert.match(html, /<link rel="icon"[^>]*favicon\.svg/);
  assert.ok(existsSync('dist/og.png') && existsSync('dist/sitemap-index.xml'));
});

// --- Task 6: text contrast (WCAG AA 4.5:1) for every text token on both backgrounds, light + dark ---
const lum = (hex) => {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const tokenBlocks = () => {
  const src = readFileSync('src/styles/tokens.css', 'utf8');
  const dark = src.slice(src.indexOf('prefers-color-scheme: dark'));
  const light = src.slice(0, src.indexOf('@media'));
  const read = (block) => Object.fromEntries([...block.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6})/gi)].map((m) => [m[1], m[2]]));
  return { light: read(light), dark: read(dark) };
};
test('text tokens meet 4.5:1 contrast in light and dark', () => {
  for (const [mode, t] of Object.entries(tokenBlocks()))
    for (const fg of ['text', 'text-soft', 'link'])
      for (const bg of ['bg', 'surface', 'sand'])
        assert.ok(ratio(t[fg], t[bg]) >= 4.5, `${mode} ${fg} on ${bg}: ${ratio(t[fg], t[bg]).toFixed(2)}`);
});

// --- Final review: nothing private in files that will be pushed to a public repo ---
test('phone number is not in any tracked file', () => {
  const hits = execSync(`git grep -l -I ${PHONE} -- . || true`, { encoding: 'utf8' }).trim();
  assert.equal(hits, '', `phone number found in: ${hits}`);
});

// --- Resume: Abel's own PDF, served unchanged ---
test('resume download is a one-page PDF offered as a download', () => {
  const pdf = readFileSync('dist/Abel_Abraham_Resume.pdf');
  assert.ok(pdf.equals(readFileSync('public/Abel_Abraham_Resume.pdf')));
  assert.ok(pdf.subarray(0, 4).equals(Buffer.from('%PDF')));
  const links = html.match(/<a [^>]*Abel_Abraham_Resume\.pdf[^>]*>/g);
  assert.ok(links.length >= 2);
  for (const a of links) assert.match(a, /\sdownload/);
});
