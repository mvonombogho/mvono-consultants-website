// Generates the free DOSH downloads in public/downloads/ from lib/dosh/regulations.js.
// Re-run after changing the guides:  node scripts/generate-dosh-pdfs.mjs
// Needs Playwright with Chromium (npm i -D playwright && npx playwright install chromium).
import { createRequire } from 'module';
import { mkdirSync } from 'fs';
import { fileURLToPath } from 'url';
import path from 'path';
import { regulations, recurringObligations, getRegulation, SITE_URL, formatReviewDate } from '../lib/dosh/regulations.js';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const outDir = path.join(root, 'public', 'downloads');
mkdirSync(outDir, { recursive: true });

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const reviewed = formatReviewDate(regulations.map((r) => r.lastReviewed).sort().at(-1));

const page = (title, subtitle, body) => `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${esc(title)}</title>
<style>
  @page { size: A4; margin: 16mm 14mm 18mm; }
  * { box-sizing: border-box; }
  body { font-family: Helvetica, Arial, sans-serif; color: #0f172a; font-size: 10.5pt; line-height: 1.45; margin: 0; }
  header { background: linear-gradient(135deg, #1e3a8a, #0f172a); color: #fff; padding: 16px 18px; border-radius: 6px; margin-bottom: 14px; }
  header p { margin: 0; color: #bfdbfe; font-size: 9.5pt; }
  h1 { font-size: 19pt; margin: 2px 0 4px; }
  h2 { font-size: 12.5pt; color: #1e3a8a; margin: 16px 0 6px; break-after: avoid; }
  table { width: 100%; border-collapse: collapse; }
  th, td { border: 1px solid #cbd5e1; padding: 6px 7px; text-align: left; vertical-align: top; }
  th { background: #f1f5f9; font-size: 9.5pt; }
  tr { break-inside: avoid; }
  .box { width: 13px; height: 13px; border: 1.5px solid #334155; display: inline-block; border-radius: 2px; }
  .ref { color: #475569; font-size: 8.5pt; white-space: nowrap; }
  .blank { min-width: 70px; }
  footer { margin-top: 16px; font-size: 8.5pt; color: #475569; border-top: 1px solid #cbd5e1; padding-top: 8px; }
</style></head><body>
<header><p>Mvono Consultants · DOSH Compliance Guides</p><h1>${esc(title)}</h1><p>${esc(subtitle)}</p></header>
${body}
<footer>This document summarises Kenyan law for employers; it is not legal advice and does not replace the official text.
Last reviewed ${esc(reviewed)}. Full guides with links to the official text: ${esc(SITE_URL)}/dosh ·
Mvono Consultants · sales@mvonoconsultants.com · +254 701 868 849</footer>
</body></html>`;

const calendar = page(
  'DOSH Annual Compliance Calendar',
  'Recurring obligations under the OSH Act, 2007 and its rules. Record when each was last done and when it is next due.',
  `<table><thead><tr><th>Obligation</th><th>How often</th><th>Legal basis</th><th class="blank">Last done</th><th class="blank">Next due</th></tr></thead><tbody>
${recurringObligations
  .map((o) => `<tr><td>${esc(o.task)}</td><td>${esc(o.frequency)}</td><td class="ref">${esc(o.basis)}</td><td></td><td></td></tr>`)
  .join('\n')}
</tbody></table>
<h2>Also check</h2>
<table><tbody>
<tr><td>Written safety and health policy in place and brought to employees’ attention</td><td class="ref">OSH Act s.7</td><td style="width:22px"><span class="box"></span></td></tr>
<tr><td>Safety and health committee set up (20 or more workers)</td><td class="ref">OSH Act s.9; LN 31 of 2004</td><td><span class="box"></span></td></tr>
<tr><td>Accident reporting procedure: fatal within 24 hours, others in writing within 7 days</td><td class="ref">OSH Act s.21</td><td><span class="box"></span></td></tr>
<tr><td>Enough certified first aiders for your headcount, and stocked first aid boxes</td><td class="ref">LN 79 of 2024</td><td><span class="box"></span></td></tr>
<tr><td>Noise survey done if machinery or processes are loud; hearing conservation above 85 dB(A)</td><td class="ref">LN 25 of 2005</td><td><span class="box"></span></td></tr>
<tr><td>Safety data sheets available for every chemical in use</td><td class="ref">OSH Act s.84; LN 60 of 2007</td><td><span class="box"></span></td></tr>
</tbody></table>`
);

const fire = getRegulation('legal-notice-59-of-2007-fire-risk-reduction-rules');
const checklist = page(
  'Fire Safety Readiness Checklist',
  `Based on the ${fire.officialTitle} (${fire.citation}). Use it before your annual fire safety audit.`,
  fire.requirementGroups
    .map(
      (g) => `<h2>${esc(g.title)}</h2><table><tbody>
${g.items
  .map((i) => `<tr><td style="width:22px"><span class="box"></span></td><td>${esc(i.text)}${i.ref ? ` <span class="ref">(${esc(i.ref)})</span>` : ''}</td></tr>`)
  .join('\n')}
</tbody></table>`
    )
    .join('\n')
);

const browser = await chromium.launch();
for (const [file, html] of [
  ['dosh-annual-compliance-calendar.pdf', calendar],
  ['fire-safety-readiness-checklist.pdf', checklist],
]) {
  const p = await browser.newPage();
  await p.setContent(html, { waitUntil: 'load' });
  await p.pdf({ path: path.join(outDir, file), format: 'A4', printBackground: true });
  await p.close();
  console.log('wrote', path.join('public/downloads', file));
}
await browser.close();
