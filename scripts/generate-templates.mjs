// Generates the free templates in public/downloads/templates/ (an editable .docx
// and a printable .pdf each) from lib/templates/templates.js.
// Re-run after changing a template:  node scripts/generate-templates.mjs
// Needs the `docx` dev dependency and Playwright with Chromium.
import { createRequire } from 'module';
import { mkdirSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import path from 'path';
import {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, HeadingLevel,
  AlignmentType, ShadingType, BorderStyle, Footer, PageOrientation,
} from 'docx';
import { templates } from '../lib/templates/templates.js';
import { SITE_URL } from '../lib/site.js';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const outDir = path.join(root, 'public', 'downloads', 'templates');
mkdirSync(outDir, { recursive: true });

const CREDIT = `Free template from Mvono Consultants · ${SITE_URL.replace('https://', '')} · sales@mvonoconsultants.com · +254 701 868 849`;
const BLUE = '1E3A8A';

// Wide tables (many columns) read better in landscape.
const isLandscape = (t) => t.document.some((b) => b.table && b.table.head.length >= 7);

// ------------------------------------------------------------------ DOCX
const run = (text, opts = {}) => new TextRun({ text, font: 'Arial', size: 20, ...opts });
const para = (text, opts = {}) => new Paragraph({ children: [run(text, opts.run)], spacing: { after: 120 }, ...opts.para });

function cell(text, { header = false, width } = {}) {
  return new TableCell({
    children: [new Paragraph({ children: [run(text || '', { bold: header, size: header ? 18 : 20 })] })],
    shading: header ? { type: ShadingType.CLEAR, fill: 'E2E8F0', color: 'auto' } : undefined,
    width: width ? { size: width, type: WidthType.PERCENTAGE } : undefined,
    margins: { top: 60, bottom: 60, left: 80, right: 80 },
  });
}

function docxTable({ head, rows = [], blankRows = 0, widths }) {
  const body = [...rows, ...Array.from({ length: blankRows }, () => head.map(() => ''))];
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      new TableRow({ tableHeader: true, children: head.map((h, i) => cell(h, { header: true, width: widths?.[i] })) }),
      ...body.map((r) => new TableRow({ height: { value: 400, rule: 'atLeast' }, children: r.map((c, i) => cell(c, { width: widths?.[i] })) })),
    ],
  });
}

function docxBlocks(blocks) {
  const out = [];
  for (const b of blocks) {
    if (b.h) out.push(new Paragraph({ heading: HeadingLevel.HEADING_2, spacing: { before: 280, after: 120 }, children: [run(b.h, { bold: true, size: 26, color: BLUE })] }));
    else if (b.p) out.push(para(b.p));
    else if (b.note)
      out.push(new Paragraph({
        children: [run(b.note, { bold: true })],
        shading: { type: ShadingType.CLEAR, fill: 'FEF3C7', color: 'auto' },
        border: { left: { style: BorderStyle.SINGLE, size: 18, color: 'D97706' } },
        spacing: { after: 160 },
      }));
    else if (b.fields)
      out.push(docxTable({ head: ['Item', 'Details'], rows: b.fields.map((f) => [f, '']), widths: [35, 65] }), para(''));
    else if (b.table) out.push(docxTable(b.table), para(''));
    else if (b.checklist) b.checklist.forEach((c) => out.push(para(`☐  ${c}`, { para: { spacing: { after: 60 } } })));
    else if (b.list) b.list.forEach((c) => out.push(new Paragraph({ children: [run(c)], bullet: { level: 0 }, spacing: { after: 60 } })));
    else if (b.signatures)
      out.push(docxTable({ head: ['Role', 'Name', 'Signature', 'Date'], rows: b.signatures.map((s) => [s, '', '', '']), widths: [28, 28, 26, 18] }), para(''));
  }
  return out;
}

async function writeDocx(t) {
  const landscape = isLandscape(t);
  const doc = new Document({
    creator: 'Mvono Consultants',
    title: t.name,
    styles: { default: { document: { run: { font: 'Arial', size: 20 } } } },
    sections: [{
      properties: { page: { size: { orientation: landscape ? PageOrientation.LANDSCAPE : PageOrientation.PORTRAIT }, margin: { top: 900, bottom: 900, left: 900, right: 900 } } },
      footers: { default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [run(CREDIT, { size: 16, color: '64748B' })] })] }) },
      children: [
        new Paragraph({ children: [run('[Company name]', { size: 22, color: '64748B' })] }),
        new Paragraph({ heading: HeadingLevel.TITLE, spacing: { after: 240 }, children: [run(t.name, { bold: true, size: 36, color: BLUE })] }),
        ...docxBlocks(t.document),
      ],
    }],
  });
  const file = path.join(outDir, `${t.slug}.docx`);
  writeFileSync(file, await Packer.toBuffer(doc));
  return file;
}

// ------------------------------------------------------------------ PDF
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function htmlTable({ head, rows = [], blankRows = 0, widths }) {
  const body = [...rows, ...Array.from({ length: blankRows }, () => head.map(() => ''))];
  const cols = widths ? `<colgroup>${widths.map((w) => `<col style="width:${w}%">`).join('')}</colgroup>` : '';
  return `<table>${cols}<thead><tr>${head.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>
${body.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('\n')}</tbody></table>`;
}

function htmlBlocks(blocks) {
  return blocks.map((b) => {
    if (b.h) return `<h2>${esc(b.h)}</h2>`;
    if (b.p) return `<p>${esc(b.p)}</p>`;
    if (b.note) return `<p class="note">${esc(b.note)}</p>`;
    if (b.fields) return htmlTable({ head: ['Item', 'Details'], rows: b.fields.map((f) => [f, '']), widths: [35, 65] });
    if (b.table) return htmlTable(b.table);
    if (b.checklist) return `<ul class="check">${b.checklist.map((c) => `<li><span class="box"></span>${esc(c)}</li>`).join('')}</ul>`;
    if (b.list) return `<ul>${b.list.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>`;
    if (b.signatures) return htmlTable({ head: ['Role', 'Name', 'Signature', 'Date'], rows: b.signatures.map((s) => [s, '', '', '']), widths: [28, 28, 26, 18] });
    return '';
  }).join('\n');
}

const pdfHtml = (t) => `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${esc(t.name)}</title><style>
  * { box-sizing: border-box; }
  body { font-family: Helvetica, Arial, sans-serif; color: #0f172a; font-size: 10pt; line-height: 1.4; margin: 0; }
  .co { color: #64748b; margin: 0 0 2px; }
  h1 { font-size: 18pt; color: #1e3a8a; margin: 0 0 12px; padding-bottom: 8px; border-bottom: 2px solid #1e3a8a; }
  h2 { font-size: 12pt; color: #1e3a8a; margin: 16px 0 6px; break-after: avoid; }
  p { margin: 0 0 8px; }
  .note { background: #fef3c7; border-left: 4px solid #d97706; padding: 8px 10px; font-weight: bold; }
  table { width: 100%; border-collapse: collapse; margin-bottom: 10px; }
  th, td { border: 1px solid #94a3b8; padding: 5px 6px; text-align: left; vertical-align: top; }
  th { background: #e2e8f0; font-size: 9pt; }
  td { height: 24px; }
  tr { break-inside: avoid; }
  ul { margin: 0 0 8px; padding-left: 18px; }
  ul.check { list-style: none; padding: 0; columns: 2; }
  ul.check li { margin-bottom: 5px; }
  .box { display: inline-block; width: 11px; height: 11px; border: 1.5px solid #334155; border-radius: 2px; margin-right: 7px; vertical-align: -1px; }
</style></head><body>
<p class="co">[Company name]</p>
<h1>${esc(t.name)}</h1>
${htmlBlocks(t.document)}
</body></html>`;

const browser = await chromium.launch();
for (const t of templates) {
  const docx = await writeDocx(t);
  const page = await browser.newPage();
  await page.setContent(pdfHtml(t), { waitUntil: 'load' });
  const pdf = path.join(outDir, `${t.slug}.pdf`);
  await page.pdf({
    path: pdf,
    format: 'A4',
    landscape: isLandscape(t),
    printBackground: true,
    margin: { top: '14mm', bottom: '16mm', left: '12mm', right: '12mm' },
    displayHeaderFooter: true,
    headerTemplate: '<span></span>',
    footerTemplate: `<div style="font-size:7.5pt;color:#64748b;width:100%;text-align:center;font-family:Helvetica,Arial">${esc(CREDIT)} · Page <span class="pageNumber"></span> of <span class="totalPages"></span></div>`,
  });
  await page.close();
  console.log('wrote', path.relative(root, docx), '+ .pdf');
}
await browser.close();
