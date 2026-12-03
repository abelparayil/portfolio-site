import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, globSync } from 'node:fs';
import { execSync } from 'node:child_process';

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

test('zero client JS', () => assert.equal(globSync('dist/**/*.js').length, 0));

test('tokens', () => {
  for (const v of ['#faf9f7', '#1a1a1a', '#e6e3de', '#6f6a62']) assert.ok(css.includes(v), v);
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
    for (const fg of ['text', 'text-soft', 'muted'])
      for (const bg of ['bg', 'surface'])
        assert.ok(ratio(t[fg], t[bg]) >= 4.5, `${mode} ${fg} on ${bg}: ${ratio(t[fg], t[bg]).toFixed(2)}`);
});

// --- Final review: nothing private in files that will be pushed to a public repo ---
test('phone number is not in any tracked file', () => {
  const hits = execSync(`git grep -l -I ${PHONE} -- . || true`, { encoding: 'utf8' }).trim();
  assert.equal(hits, '', `phone number found in: ${hits}`);
});

// --- Web resume (generated by scripts/make-resume.mjs from src/data) ---
const resumeHtml = () => readFileSync('resume/resume.html', 'utf8');
const resumeText = () => resumeHtml().replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ')
  .replace(/&amp;/g, '&').replace(/\s+/g, ' ');

test('web resume: Relo named consistently, no phone, nothing internal', () => {
  const t = resumeText();
  assert.match(t, /Relo/);
  assert.match(t, /Founder & sole engineer/);
  assert.match(t, /In development/);
  assert.doesNotMatch(t, /MedicShift/i);
  assert.doesNotMatch(t, /\+965/);
  for (const bad of [new RegExp(PHONE), /PPLIO \d{2,}/, /dev\.azure\.com/, /@pplio\.com/, /\d[\d,]* PRs?\b/])
    assert.doesNotMatch(t, bad, `found ${bad}`);
  for (const s of ['abelabr321@gmail.com', 'github.com/abelparayil', 'linkedin.com/in/abel-abraham-b93b61142',
       'Associate Full Stack Developer', 'Workspace migration & import', 'Vellore Institute of Technology'])
    assert.ok(t.includes(s), s);
});

test('web resume PDF is a single page', () => {
  const pdf = readFileSync('public/Abel_Abraham_Resume.pdf', 'latin1');
  assert.ok(pdf.startsWith('%PDF'));
  assert.equal((pdf.match(/\/Type\s*\/Page(?!s)/g) ?? []).length, 1);
});
