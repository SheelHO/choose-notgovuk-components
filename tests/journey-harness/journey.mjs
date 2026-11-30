#!/usr/bin/env node
/**
 * Drives the clickable journey in a real browser with Playwright and checks behaviour that a static
 * render cannot show: focus moves to the error summary, titles change, summary links reach the field,
 * answers are kept, change links return to check answers, keyboard-only use works, axe passes on error
 * states, and 320px width does not scroll sideways.
 *
 *   npm install && npm test          (builds, serves dist/, runs this)
 *   node journey.mjs [--chrome PATH] [--json]
 *
 * It tests the templates as wired in app.tsx. It does not test your service, and it is not a
 * substitute for testing with screen reader users. Exit status 1 if any check fails.
 */
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { start } from './serve.mjs';
import { launch, collector } from '../../scripts/lib/browser.mjs';
import { checkErrorPattern, checkSummaryLinksMoveFocus } from '../../scripts/lib/error-pattern.mjs';

const args = process.argv.slice(2);
const json = args.includes('--json');
const chrome = args.includes('--chrome') ? args[args.indexOf('--chrome') + 1] : undefined;
const require = createRequire(import.meta.url);
const axeSource = readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');

const c = collector();
const srv = await start(0);
const browser = await launch(chrome);
const ctx = await browser.newContext({ viewport: { width: 1024, height: 800 } });
const page = await ctx.newPage();
const problems = [];
page.on('pageerror', (e) => problems.push(`page error: ${e.message}`));
page.on('console', (m) => m.type() === 'error' && problems.push(`console error: ${m.text()}`));

const go = (path) => page.goto(srv.url + path);
const title = () => page.title();
const submit = async () => {
  await page.getByRole('button', { name: /^(continue|confirm and send)$/i }).click();
  await page.waitForTimeout(80);
};

async function axeNow(scope) {
  await page.evaluate(axeSource);
  const r = await page.evaluate(() =>
    // eslint-disable-next-line no-undef
    axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] } }));
  c.check(scope, 'axe: no WCAG A/AA violations', r.violations.length === 0,
    r.violations.map((v) => `${v.id} (${v.nodes.length}): ${v.help}`).join('; '));
}

async function noSideways(scope) {
  const small = await browser.newContext({ viewport: { width: 320, height: 700 } });
  const p = await small.newPage();
  await p.goto(page.url());
  const over = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  c.check(scope, 'no horizontal scroll at 320px', over <= 0, `Page is ${over}px wider than the viewport`);
  await small.close();
}

try {
  // 1. Start page and entry
  await go('/');
  c.check('start', 'title is page name - service', /^Apply for a licence - /.test(await title()), `Title is "${await title()}"`);
  c.check('start', 'one h1', (await page.locator('h1').count()) === 1);
  await page.locator('.govuk-button--start').click();
  await page.waitForURL('**/full-name');

  // 2. Text question: submit empty
  await submit();
  await checkErrorPattern(page, c, 'full name: empty');
  await checkSummaryLinksMoveFocus(page, c, 'full name: empty');
  await axeNow('full name: empty');
  await noSideways('full name: empty');

  // 3. Whitespace only is treated as empty, value is kept when valid, error clears on fix
  await page.fill('#fullName-input', '   ');
  await submit();
  await checkErrorPattern(page, c, 'full name: spaces only');
  await page.fill('#fullName-input', 'Sarah Philips');
  await submit();
  await page.waitForURL('**/has-premises');
  await checkErrorPattern(page, c, 'next page after fixing', { expectErrors: false });
  c.check('has-premises', 'title is the question', /^Do you have a premises licence\? - /.test(await title()), await title());

  // 4. Back link keeps the answer
  await page.getByRole('link', { name: /^back$/i }).click();
  await page.waitForURL('**/full-name');
  c.check('back link', 'answer is still there', (await page.inputValue('#fullName-input')) === 'Sarah Philips', 'Name was lost when going back');
  await submit();
  await page.waitForURL('**/has-premises');

  // 5. Radios: error, link to first radio, no preselection
  const preselected = await page.locator('input[type=radio]:checked').count();
  c.check('has-premises', 'nothing is pre-selected', preselected === 0, `${preselected} radios are checked on arrival`);
  await submit();
  await checkErrorPattern(page, c, 'premises: none chosen');
  await checkSummaryLinksMoveFocus(page, c, 'premises: none chosen');
  await axeNow('premises: none chosen');
  await page.check('input[value=yes]');
  await submit();
  await page.waitForURL('**/event-size');

  // 6. Radios with hint and divider
  await submit();
  await checkErrorPattern(page, c, 'size: none chosen');
  await page.check('input[value="50-499"]');
  await submit();
  await page.waitForURL('**/event-date');

  // 7. Date: empty, partial, impossible, past, valid. Answers are kept after errors.
  await submit();
  await checkErrorPattern(page, c, 'date: empty');
  await axeNow('date: empty');
  await page.fill('#eventDate-day', '12');
  await page.fill('#eventDate-year', '2031');
  await submit();
  const partial = await checkErrorPattern(page, c, 'date: month missing');
  c.check('date: month missing', 'summary link goes to the month box', partial.links[0]?.hash === 'eventDate-month', `Link goes to #${partial.links[0]?.hash}`);
  await checkSummaryLinksMoveFocus(page, c, 'date: month missing');
  c.check('date: month missing', 'day and year are kept', (await page.inputValue('#eventDate-day')) === '12' && (await page.inputValue('#eventDate-year')) === '2031', 'Entered values were cleared by the error');
  await page.fill('#eventDate-month', '2');
  await page.fill('#eventDate-day', '31');
  await submit();
  const real = await checkErrorPattern(page, c, 'date: 31 February');
  c.check('date: 31 February', 'message says must be a real date', /real date/.test(real.links[0]?.text || ''), real.links[0]?.text);
  await page.fill('#eventDate-year', '2001');
  await page.fill('#eventDate-day', '5');
  await submit();
  await checkErrorPattern(page, c, 'date: in the past');
  await page.fill('#eventDate-year', '2031');
  await page.fill('#eventDate-month', '3');
  await submit();
  await page.waitForURL('**/check-answers');

  // 8. Check answers: shows answers, change link has hidden context, change returns here
  const body = await page.locator('main').innerText();
  c.check('check answers', 'shows the name entered', body.includes('Sarah Philips'), 'Name not shown');
  c.check('check answers', 'shows the date entered', /5\s*3\s*2031/.test(body), 'Date not shown');
  const hidden = await page.locator('.govuk-summary-list__actions .govuk-visually-hidden').allInnerTexts();
  c.check('check answers', 'change links have hidden context', hidden.length >= 2 && hidden.every((t) => t.trim().length > 2), `Hidden text: ${JSON.stringify(hidden)}`);
  c.check('check answers', 'one h1', (await page.locator('h1').count()) === 1);
  await axeNow('check answers');
  await page.getByRole('link', { name: /change.*full name/i }).click();
  await page.waitForURL('**/full-name?change=1');
  c.check('change link', 'answer is pre-filled', (await page.inputValue('#fullName-input')) === 'Sarah Philips', 'Name not pre-filled');
  await page.fill('#fullName-input', 'Sarah Jane Philips');
  await submit();
  await page.waitForURL('**/check-answers');
  c.check('change link', 'returns to check answers with new value', (await page.locator('main').innerText()).includes('Sarah Jane Philips'), 'Updated name not shown');

  // 9. Submit and confirmation
  await page.getByRole('button', { name: /confirm and send/i }).click();
  await page.waitForURL('**/confirmation');
  c.check('confirmation', 'shows a reference number', /HDJ2123F/.test(await page.locator('main').innerText()), 'No reference');
  c.check('confirmation', 'title says application complete', /^Application complete - /.test(await title()), await title());
  await axeNow('confirmation');

  // 10. Not found
  await go('/nowhere');
  c.check('not found', 'heading and title', /Page not found/.test(await page.locator('h1').innerText()) && /^Page not found/.test(await title()), await title());
  await axeNow('not found');

  // 10b. Check if you can: checkboxes with an exclusive "None of these", and results pages
  await go('/vehicles');
  await submit();
  await checkErrorPattern(page, c, 'vehicles: none chosen');
  await checkSummaryLinksMoveFocus(page, c, 'vehicles: none chosen');
  await axeNow('vehicles: none chosen');
  await page.check('input[value=car]');
  await page.check('input[value=none]');
  c.check('vehicles: exclusive option', 'ticking "None of these" clears the others',
    !(await page.isChecked('input[value=car]')), 'Car is still ticked next to "None of these". The govuk-frontend checkboxes script is not running.');
  await page.check('input[value=car]');
  c.check('vehicles: exclusive option', 'ticking another option clears "None of these"',
    !(await page.isChecked('input[value=none]')), '"None of these" is still ticked next to Car');
  await submit();
  await page.waitForURL('**/result-yes');
  c.check('result: can apply', 'h1 states the outcome', /You can apply/.test(await page.locator('h1').innerText()));
  await checkErrorPattern(page, c, 'result: can apply', { expectErrors: false });
  await axeNow('result: can apply');
  await go('/result-no');
  c.check('result: cannot apply', 'is a normal page: no error summary, no Error: title', (await page.locator('.govuk-error-summary').count()) === 0 && !/^Error:/.test(await title()));
  await axeNow('result: cannot apply');

  // 10c. Sensitive service: Exit this page
  await ctx.route('https://www.bbc.co.uk/**', (r) => r.fulfill({ contentType: 'text/html', body: '<title>Exited</title>exited' }));
  await go('/sensitive');
  c.check('sensitive: interruption', 'explains how to leave and links to safety advice',
    /Shift key 3 times/.test(await page.locator('main').innerText()) && (await page.locator('main a[href="/sensitive/safety"]').count()) === 1);
  await axeNow('sensitive: interruption');
  await page.getByRole('button', { name: /continue/i }).or(page.getByRole('link', { name: /continue/i })).first().click();
  await page.waitForURL('**/sensitive/report');
  const exit = page.locator('.govuk-exit-this-page__button');
  c.check('sensitive: report page', 'has Exit this page', (await exit.count()) === 1, 'No .govuk-exit-this-page__button');
  c.check('sensitive: report page', 'button is named "Emergency Exit this page"', /Emergency\s+Exit this page/.test((await exit.innerText()) + ' ' + (await exit.textContent())) , await exit.textContent());
  const before = await page.evaluate(() => {
    const e = document.querySelector('.govuk-exit-this-page'), h = document.querySelector('main h1');
    return !!e && !!h && !!(e.compareDocumentPosition(h) & Node.DOCUMENT_POSITION_FOLLOWING);
  });
  c.check('sensitive: report page', 'Exit this page comes before the page content', before);
  c.check('sensitive: report page', 'button is styled (warning colour, not unstyled link)',
    await exit.evaluate((el) => getComputedStyle(el).backgroundColor !== 'rgba(0, 0, 0, 0)' && getComputedStyle(el).display !== 'inline'),
    'Exit this page has no styles. Add the govuk-frontend exit-this-page Sass.');
  await axeNow('sensitive: report page');
  await noSideways('sensitive: report page');
  for (let i = 0; i < 3; i++) {
    await page.keyboard.press('Shift');
    await page.waitForTimeout(120);
  }
  await page.waitForURL('https://www.bbc.co.uk/**', { timeout: 4000 }).catch(() => {});
  c.check('sensitive: Shift x3', 'leaves the service', /bbc\.co\.uk/.test(page.url()), `Still on ${page.url()}. The govuk-frontend ExitThisPage script is not running.`);
  await go('/sensitive/report');
  await exit.click();
  await page.waitForURL('https://www.bbc.co.uk/**', { timeout: 4000 }).catch(() => {});
  c.check('sensitive: click', 'leaves the service', /bbc\.co\.uk/.test(page.url()), `Still on ${page.url()}`);
  await go('/sensitive/safety');
  c.check('sensitive: safety page', 'has Exit this page too', (await page.locator('.govuk-exit-this-page__button').count()) === 1);
  await axeNow('sensitive: safety page');
  const nojs = await browser.newContext({ javaScriptEnabled: false });
  const np = await nojs.newPage();
  await nojs.route('https://www.bbc.co.uk/**', (r) => r.fulfill({ contentType: 'text/html', body: '<title>Exited</title>exited' }));
  await np.goto(srv.url + '/sensitive/report');
  const empty = await np.locator('main').innerText().catch(() => '');
  c.check('sensitive: JavaScript off', 'is a client-rendered page, so nothing renders without JavaScript (harness limit)', true, empty, { advice: true });
  await nojs.close();

  // 11. Keyboard only: skip link first, Enter submits, focus lands on summary
  await go('/full-name');
  await page.keyboard.press('Tab');
  const first = await page.evaluate(() => ({ cls: document.activeElement?.className || '', text: document.activeElement?.textContent?.trim() || '' }));
  c.check('keyboard', 'first Tab stop is the skip link', /skip/i.test(first.cls) || /skip to main/i.test(first.text), `First stop: ${first.text}`);
  await page.focus('#fullName-input');
  await page.keyboard.press('Enter');
  await page.waitForTimeout(80);
  await checkErrorPattern(page, c, 'keyboard: Enter in empty field');

  // 12. Reload on a deep page, and unexpected console errors
  await go('/event-date');
  c.check('deep link', 'a question page loads directly', (await page.locator('h1').count()) === 1, 'No single h1 on a direct load');
  c.check('console', 'no page or console errors during the run', problems.length === 0, problems.slice(0, 3).join(' | '));
} catch (e) {
  c.check('run', 'journey completed without a thrown error', false, String(e.message).split('\n').slice(0, 3).join(' '));
} finally {
  await browser.close();
  await srv.close();
}

const fails = c.failures;
if (json) {
  console.log(JSON.stringify({ total: c.results.length, failed: fails.length, advice: c.advice.length, results: c.results }, null, 2));
} else {
  const scopes = [...new Set(c.results.map((r) => r.scope))];
  for (const sc of scopes) {
    const rs = c.results.filter((r) => r.scope === sc);
    const bad = rs.filter((r) => !r.ok);
    console.log(`${bad.some((r) => !r.advice) ? 'FAIL' : 'ok  '} ${sc} (${rs.length - bad.length}/${rs.length})`);
    for (const r of bad) console.log(`       ${r.advice ? 'advice' : 'FAIL  '} ${r.name}${r.detail ? ': ' + r.detail : ''}`);
  }
  console.log(`\n${c.results.length - fails.length - c.advice.length} passed, ${fails.length} failed, ${c.advice.length} advice`);
  console.log('Automated browser checks only. Not a substitute for screen reader and user testing.');
}
process.exit(fails.length ? 1 : 0);
