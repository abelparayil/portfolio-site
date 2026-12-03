// Builds the one-page web resume from the site's data and prints it to PDF with headless Chrome.
//   npm run resume   →  resume/resume.html  +  public/Abel_Abraham_Resume.pdf
// Needs Node 22.18+ (imports the .ts data files directly) and Google Chrome.
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

import { profile } from '../src/data/profile.ts';
import { pplio } from '../src/data/experience.ts';
import { relo, otherProjects } from '../src/data/projects.ts';
import { skillGroups, education } from '../src/data/skills.ts';
import { resume } from '../src/data/resume.ts';

const esc = (s) => s.replace(/&(?!amp;)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// Bullets may carry a leading <b>…</b>; escape everything else.
const bullet = (s) => {
  const m = s.match(/^<b>(.*?)<\/b>(.*)$/);
  return m ? `<b>${esc(m[1])}</b>${esc(m[2])}` : esc(s);
};
const bare = (href) => href.replace(/^mailto:/, '').replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
const { github, linkedin, email } = profile.links;

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<title>${esc(profile.name)} — Resume</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,400;6..72,500&display=swap">
<style>
  @page { size: A4; margin: 11mm 14mm; }
  * { box-sizing: border-box; }
  body { margin: 0; color: #1a1a1a; font: 9.2pt/1.36 -apple-system, "Helvetica Neue", Arial, sans-serif; }
  h1, h2, h3 { font-family: "Newsreader", Georgia, serif; font-weight: 400; margin: 0; }
  h1 { font-size: 25pt; line-height: 1.05; }
  .headline { color: #4a4844; margin-top: 2pt; }
  .contact { margin-top: 5pt; color: #4a4844; }
  .contact a { color: inherit; text-decoration: none; }
  .contact span + span::before { content: "·"; margin: 0 6pt; color: #6f6a62; }
  h2 { font-family: inherit; font-size: 7.6pt; letter-spacing: .14em; text-transform: uppercase; color: #6f6a62;
       margin: 8.5pt 0 3.5pt; padding-bottom: 2.5pt; border-bottom: 1px solid #e6e3de; font-weight: 500; }
  h3 { font-size: 12pt; }
  .row { display: flex; justify-content: space-between; align-items: baseline; gap: 10pt; }
  .meta { color: #6f6a62; white-space: nowrap; }
  .sub { color: #4a4844; }
  ul { margin: 3pt 0 0; padding-left: 12pt; }
  li { margin-top: 1.2pt; }
  p { margin: 0; }
  .block + .block { margin-top: 4.5pt; }
  .skills div { margin-top: 1.5pt; }
  .skills b { font-weight: 600; }
</style></head>
<body>
  <h1>${esc(profile.name)}</h1>
  <p class="headline">${esc(resume.headline)}</p>
  <p class="contact">
    <span><a href="${email.href}">${bare(email.href)}</a></span>
    <span><a href="${linkedin.href}">${bare(linkedin.href)}</a></span>
    <span><a href="${github.href}">${bare(github.href)}</a></span>
  </p>

  <h2>Summary</h2>
  <p>${esc(resume.summary)}</p>

  <h2>Experience</h2>
  <div class="block">
    <div class="row"><h3>${esc(pplio.company)} <span class="sub">— ${esc(pplio.title)}</span></h3>
      <span class="meta">${esc(pplio.period)} · ${esc(pplio.location)}</span></div>
    <ul>${resume.pplioBullets.map((b) => `<li>${bullet(b)}</li>`).join('')}</ul>
  </div>

  <h2>Projects</h2>
  <div class="block">
    <div class="row"><h3>${esc(relo.name)} <span class="sub">— ${esc(relo.role)}</span></h3>
      <span class="meta">${esc(relo.status)}</span></div>
    <p>${esc(relo.summary.split('. ')[0])}.</p>
    <ul>${[...relo.built, ...relo.engineering].map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
  </div>
  ${otherProjects.map((p) => `
  <div class="block">
    <div class="row"><h3>${esc(p.name)}</h3><span class="meta">${esc(p.stack.join(', '))}</span></div>
    <p>${esc(p.summary)}</p>
  </div>`).join('')}

  <h2>Skills</h2>
  <div class="skills">${skillGroups.map((g) => `<div><b>${esc(g.label)}:</b> ${esc(g.items.join(', '))}</div>`).join('')}</div>

  <h2>Education</h2>
  ${education.map((e) => `
  <div class="block">
    <div class="row"><h3>${esc(e.school)}</h3><span class="meta">${esc(e.period)}</span></div>
    <p class="sub">${esc(e.degree)} · ${esc(e.place)}</p>
  </div>`).join('')}
</body></html>
`;

mkdirSync('resume', { recursive: true });
writeFileSync('resume/resume.html', html);

const chrome = process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
if (!existsSync(chrome)) throw new Error(`Chrome not found at ${chrome}; set CHROME_PATH`);
execFileSync(chrome, [
  '--headless=new', '--disable-gpu', '--no-pdf-header-footer', '--virtual-time-budget=4000',
  `--print-to-pdf=${resolve('public/Abel_Abraham_Resume.pdf')}`,
  pathToFileURL(resolve('resume/resume.html')).href,
], { stdio: 'ignore' });
console.log('wrote resume/resume.html and public/Abel_Abraham_Resume.pdf');
