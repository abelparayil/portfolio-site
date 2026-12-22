// Renders public/og.png (the image shown when the site link is shared) with headless Chrome.
// Run: npm run og
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { stacks } from '../src/data/stacks.ts';
import { renderStack } from '../src/lib/stack.ts';

const chrome = process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
if (!existsSync(chrome)) throw new Error(`Chrome not found at ${chrome}; set CHROME_PATH`);

const css = ['tokens', 'site'].map((f) => readFileSync(`src/styles/${f}.css`, 'utf8')).join('\n')
  .replace(/@media \(prefers-color-scheme: dark\) \{[\s\S]*?\n\}/, ''); // always the light theme
const { name, layers } = stacks[0];
const page = `<!doctype html><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Funnel+Display:wght@700&family=Funnel+Sans:wght@400;600&display=block">
<style>${css}
body { width: 1200px; height: 630px; overflow: hidden; background: var(--surface); display: grid;
  grid-template-columns: 560px 1fr; gap: 40px; align-items: center; padding: 0 60px; }
h1 { font-size: 104px; } p { font-size: 29px; line-height: 1.35; margin-top: 26px; }
.stage { margin: 0; } * { animation: none !important; }</style>
<div><h1>Abel Abraham</h1><p>Full-stack engineer. I take a feature through every layer.</p></div>
<div class="stage">${renderStack(name, layers, layers.length - 1)}</div>`;

const dir = mkdtempSync(join(tmpdir(), 'og-'));
try {
  writeFileSync(join(dir, 'og.html'), page);
  execFileSync(chrome, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars', `--user-data-dir=${join(dir, 'chrome')}`,
    '--window-size=1200,630', '--virtual-time-budget=4000', `--screenshot=${resolve('public/og.png')}`,
    pathToFileURL(join(dir, 'og.html')).href,
  ], { stdio: 'ignore', timeout: 45_000 });
  console.log('wrote public/og.png');
} finally {
  rmSync(dir, { recursive: true, force: true, maxRetries: 5 });
}
