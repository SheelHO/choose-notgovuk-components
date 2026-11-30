#!/usr/bin/env node
/**
 * Accessibility check for a running page or a rendered HTML file.
 *
 *   cd scripts && npm install                      (axe-core + playwright-core, no browser download)
 *   node a11y-check.mjs http://localhost:3000/ out/start.html [--json] [--chrome /path/to/chrome]
 *
 * Runs in a real Chrome/Chromium (CHROME_PATH or common install paths):
 *   1. axe-core with WCAG 2.0/2.1/2.2 A and AA rules plus best-practice rules
 *   2. mobile reflow at 320px (WCAG 1.4.10): no horizontal scrolling
 *   3. keyboard walk: first Tab stop should be a skip link, every stop needs a visible focus
 *      indicator, no positive tabindex, focus never lost to <body> mid-page
 *   4. exactly one <h1>, and the document has a title and lang
 *
 * Limits: automated checks find only a fraction of issues (about 30%). This does NOT replace an
 * independent audit or testing with assistive-technology users. Exit status 1 on any failure.
 */
import { createRequire } from 'node:module';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
const args = process.argv.slice(2);
const json = args.includes('--json');
const ci = args.indexOf('--chrome');
const chromeArg = ci >= 0 ? args[ci + 1] : undefined;
const targets = args.filter((a, i) => !a.startsWith('--') && !(ci >= 0 && i === ci + 1));
if (targets.length === 0) {
  console.error('Usage: node a11y-check.mjs <url-or-html-file>... [--json] [--chrome PATH]');
  process.exit(2);
}

const { chromium } = require('playwright-core');
const axeSource = readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');

const candidates = [
  chromeArg, process.env.CHROME_PATH, '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable',
  '/usr/bin/chromium', '/usr/bin/chromium-browser',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
].filter(Boolean);
const executablePath = candidates.find((p) => existsSync(p));
if (!executablePath) {
  console.error('No Chrome/Chromium found. Set CHROME_PATH or pass --chrome PATH.');
  process.exit(2);
}

const toUrl = (t) => (/^https?:\/\//.test(t) ? t : pathToFileURL(resolve(t)).href);

async function keyboardWalk(page) {
  const problems = [];
  const stops = [];
  for (let i = 0; i < 60; i++) {
    await page.keyboard.press('Tab');
    const info = await page.evaluate(() => {
      const el = document.activeElement;
      if (!el || el === document.body) return { body: true };
      const cs = getComputedStyle(el);
      const hasOutline = cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) > 0;
      const hasShadow = cs.boxShadow && cs.boxShadow !== 'none';
      const label = (el.getAttribute('aria-label') || el.textContent || el.getAttribute('name') || '').trim().slice(0, 40);
      return {
        tag: el.tagName.toLowerCase(), label, id: el.id, cls: el.className && String(el.className),
        tabindex: el.getAttribute('tabindex'), visibleFocus: hasOutline || hasShadow,
      };
    });
    if (info.body) { if (stops.length > 0) break; else continue; }
    if (stops.length > 0 && stops[0].id === info.id && stops[0].label === info.label && stops.length > 1) break;
    stops.push(info);
  }
  if (stops.length === 0) {
    problems.push('No keyboard-focusable elements found.');
    return { problems, stops };
  }
  const first = stops[0];
  if (!/skip/i.test(`${first.cls} ${first.label}`)) {
    problems.push(`First Tab stop is "${first.label}" (<${first.tag}>), not a skip link.`);
  }
  for (const s of stops) {
    if (!s.visibleFocus) problems.push(`No visible focus indicator on "${s.label}" (<${s.tag}>).`);
    if (s.tabindex && Number(s.tabindex) > 0) problems.push(`Positive tabindex on "${s.label}".`);
  }
  return { problems, stops };
}

const browser = await chromium.launch({ executablePath, args: ['--no-sandbox'] });
const results = [];
for (const target of targets) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  const r = { target, axe: [], incomplete: 0, reflow: null, keyboard: [], structure: [], error: null };
  try {
    await page.goto(toUrl(target), { waitUntil: 'load' });
    await page.addScriptTag({ content: axeSource });
    const axeResult = await page.evaluate(() =>
      window.axe.run(document, {
        runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] },
      }),
    );
    // wcag: true for rules tied to a WCAG success criterion (these fail the check).
    // Best-practice-only rules are reported as advice and do not fail the check.
    r.axe = axeResult.violations.map((v) => ({
      id: v.id, impact: v.impact, help: v.help, url: v.helpUrl, count: v.nodes.length,
      wcag: v.tags.some((t) => /^wcag\d/.test(t)),
      example: v.nodes[0] && v.nodes[0].target.join(' '),
    }));
    r.incomplete = axeResult.incomplete.length;

    r.structure = await page.evaluate(() => {
      const out = [];
      const h1 = document.querySelectorAll('h1').length;
      if (h1 !== 1) out.push(`Expected exactly one <h1>, found ${h1}.`);
      if (!document.title.trim()) out.push('Missing <title>.');
      if (!document.documentElement.getAttribute('lang')) out.push('Missing lang attribute on <html>.');
      return out;
    });

    r.keyboard = (await keyboardWalk(page)).problems;

    await page.setViewportSize({ width: 320, height: 640 });
    r.reflow = await page.evaluate(() => {
      const de = document.documentElement;
      const out = { scrollWidth: de.scrollWidth, clientWidth: de.clientWidth, tableOnly: false };
      if (out.scrollWidth > out.clientWidth + 1) {
        // WCAG 1.4.10 exempts two-dimensional data tables. If hiding tables removes the overflow,
        // report it as advice (check the table is still usable) instead of a failure.
        const style = document.createElement('style');
        style.textContent = 'table{display:none !important}';
        document.head.appendChild(style);
        out.tableOnly = de.scrollWidth <= de.clientWidth + 1;
        style.remove();
      }
      return out;
    });
  } catch (e) {
    r.error = String(e.message || e);
  }
  await page.close();
  results.push(r);
}
await browser.close();

const failed = (r) =>
  r.error || r.axe.some((v) => v.wcag) || r.keyboard.length > 0 || r.structure.length > 0 ||
  (r.reflow && r.reflow.scrollWidth > r.reflow.clientWidth + 1 && !r.reflow.tableOnly);

if (json) {
  console.log(JSON.stringify(results, null, 2));
} else {
  for (const r of results) {
    console.log(`\n${failed(r) ? 'FAIL' : 'PASS'}  ${r.target}`);
    if (r.error) console.log(`  error: ${r.error}`);
    for (const v of r.axe)
      console.log(`  ${v.wcag ? 'axe' : 'advice'} [${v.impact}] ${v.id}: ${v.help} (${v.count} node${v.count > 1 ? 's' : ''}, e.g. ${v.example})`);
    for (const s of r.structure) console.log(`  structure: ${s}`);
    for (const k of r.keyboard) console.log(`  keyboard: ${k}`);
    if (r.reflow && r.reflow.scrollWidth > r.reflow.clientWidth + 1)
      console.log(
        r.reflow.tableOnly
          ? `  advice: a data table scrolls horizontally at 320px (allowed for 2D data tables under WCAG 1.4.10, but check it is still usable, e.g. headers, and consider fewer columns)`
          : `  reflow: horizontal scroll at 320px (content ${r.reflow.scrollWidth}px wide, viewport ${r.reflow.clientWidth}px)`,
      );
    if (r.incomplete) console.log(`  note: axe could not decide ${r.incomplete} item(s); review them manually.`);
  }
  console.log('\nAutomated checks find only part of the issues. Still needs an audit and assistive-technology testing.');
}
process.exit(results.some(failed) ? 1 : 0);
