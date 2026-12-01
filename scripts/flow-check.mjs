#!/usr/bin/env node
/**
 * Playwright check of the validation pattern on running question pages.
 *
 *   cd scripts && npm install
 *   node flow-check.mjs http://localhost:3000/full-name http://localhost:3000/event-date [--json] [--chrome PATH]
 *
 * For each URL it submits the form empty, in a real Chrome, and checks the GOV.UK validation pattern:
 * an error summary headed "There is a problem" at the top of main, focus moved to it, title starting
 * "Error:", every summary link pointing at a real field and moving focus there, inline messages with a
 * hidden "Error:" prefix and aria-describedby, the same wording in both places, one h1, and axe on the
 * error state. It then submits a second time to catch focus that only moves once.
 *
 * Use it on pages with required answers. A page whose fields are all optional will correctly show no error:
 * the check reports that as "no error shown" so you can decide. It does not fill in valid answers,
 * check server validation, or test with a screen reader. Exit status 1 if any check fails.
 */
import { readFileSync } from 'node:fs';
import { launch, collector, resolveAny } from './lib/browser.mjs';
import { checkErrorPattern, checkSummaryLinksMoveFocus } from './lib/error-pattern.mjs';

const args = process.argv.slice(2);
const json = args.includes('--json');
const ci = args.indexOf('--chrome');
const chrome = ci >= 0 ? args[ci + 1] : undefined;
const urls = args.filter((a, i) => !a.startsWith('--') && !(ci >= 0 && i === ci + 1));
if (urls.length === 0) {
  console.error('Usage: node flow-check.mjs <url>... [--json] [--chrome PATH]');
  process.exit(2);
}

let axeSource = '';
try {
  axeSource = readFileSync(resolveAny('axe-core/axe.min.js'), 'utf8');
} catch {
  console.error('axe-core not found, skipping axe on error states. Run npm install in scripts/.');
}

const c = collector();
const browser = await launch(chrome);
try {
  for (const url of urls) {
    const page = await (await browser.newContext({ viewport: { width: 1024, height: 800 } })).newPage();
    const problems = [];
    page.on('pageerror', (e) => problems.push(e.message));
    try {
      await page.goto(url, { waitUntil: 'load' });
    } catch (e) {
      c.check(url, 'page loads', false, String(e.message).split('\n')[0]);
      continue;
    }
    const button = page.locator('main form button[type=submit], main form input[type=submit], main form button:not([type])').first();
    if (!(await button.count())) {
      c.check(url, 'has a form with a submit button', false, 'No form in main with a submit button. Skipped.', { advice: true });
      continue;
    }
    await button.click();
    await page.waitForTimeout(300);
    const s = await checkErrorPattern(page, c, url);
    if (s.hasSummary) {
      await checkSummaryLinksMoveFocus(page, c, url);
      if (axeSource) {
        await page.evaluate(axeSource);
        const r = await page.evaluate(() =>
          // eslint-disable-next-line no-undef
          axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] } }));
        c.check(url, 'axe on the error state: no WCAG A/AA violations', r.violations.length === 0,
          r.violations.map((v) => `${v.id} (${v.nodes.length})`).join(', '));
      }
      // Second failed submit: focus must move to the summary again.
      await (await page.locator('main form button[type=submit], main form input[type=submit], main form button:not([type])').first()).click();
      await page.waitForTimeout(300);
      const again = await page.evaluate(() => {
        const sm = document.querySelector('.govuk-error-summary');
        const a = document.activeElement;
        return !!sm && !!a && (sm.contains(a) || a.contains(sm)) && a !== document.body;
      });
      c.check(url, 'focus moves to the summary on a second failed submit', again, 'Focus stayed elsewhere on the second submit');
    } else {
      c.check(url, 'submitting empty shows an error', false, 'No error summary appeared. If every field is optional this is correct.', { advice: true });
    }
    c.check(url, 'no page errors', problems.length === 0, problems.slice(0, 2).join(' | '));
    await page.context().close();
  }
} finally {
  await browser.close();
}

const fails = c.failures;
if (json) {
  console.log(JSON.stringify({ total: c.results.length, failed: fails.length, advice: c.advice.length, results: c.results }, null, 2));
} else {
  for (const sc of [...new Set(c.results.map((r) => r.scope))]) {
    const rs = c.results.filter((r) => r.scope === sc);
    const bad = rs.filter((r) => !r.ok);
    console.log(`${bad.some((r) => !r.advice) ? 'FAIL' : 'ok  '} ${sc} (${rs.length - bad.length}/${rs.length})`);
    for (const r of bad) console.log(`       ${r.advice ? 'advice' : 'FAIL  '} ${r.name}${r.detail ? ': ' + r.detail : ''}`);
  }
  console.log(`\n${c.results.length - fails.length - c.advice.length} passed, ${fails.length} failed, ${c.advice.length} advice`);
  console.log('Automated browser checks only. Not a substitute for screen reader and user testing.');
}
process.exit(fails.length ? 1 : 0);
