// Checks the GOV.UK validation pattern on a page that is currently showing errors.
// Call after the user has submitted a form with invalid or missing answers.
// Everything here runs in the page, so it needs a real browser. It reports facts, the caller decides.

/** Returns { summary, links, ... } facts about the page as it is now. */
export async function readErrorState(page) {
  return page.evaluate(() => {
    const q = (s, r = document) => Array.from(r.querySelectorAll(s));
    const vis = (el) => !!el && !!(el.offsetWidth || el.offsetHeight || el.getClientRects().length);
    const summary = document.querySelector('.govuk-error-summary');
    const active = document.activeElement;
    const inSummary = !!summary && !!active && (summary.contains(active) || active.contains(summary) && active !== document.body && active !== document.documentElement);
    const links = summary
      ? q('a', summary).map((a) => {
          const href = a.getAttribute('href') || '';
          const hash = href.includes('#') ? decodeURIComponent(href.split('#')[1]) : '';
          const target = hash ? document.getElementById(hash) : null;
          return {
            text: a.textContent.trim(), href, hash,
            targetExists: !!target,
            targetTag: target ? target.tagName.toLowerCase() : '',
            targetFocusable: !!target && (target.matches('input,select,textarea,button,a[href],[tabindex]')),
          };
        })
      : [];
    const inline = q('.govuk-error-message').map((m) => {
      const hidden = m.querySelector('.govuk-visually-hidden');
      const text = m.textContent.replace(hidden ? hidden.textContent : '', '').trim();
      const group = m.closest('.govuk-form-group');
      const control = group && group.querySelector('input,select,textarea');
      const describedBy = control ? (control.getAttribute('aria-describedby') || '') : '';
      const fs = m.closest('fieldset');
      return {
        id: m.id, text, hasHiddenPrefix: !!hidden && /^error:?$/i.test(hidden.textContent.trim()),
        visible: vis(m),
        describedByControl: !!m.id && (describedBy.split(/\s+/).includes(m.id) || (!!fs && (fs.getAttribute('aria-describedby') || '').split(/\s+/).includes(m.id))),
      };
    });
    const heading = summary ? (summary.querySelector('.govuk-error-summary__title') || summary.querySelector('h2')) : null;
    const main = document.querySelector('main');
    const form = document.querySelector('main form');
    return {
      title: document.title,
      hasSummary: !!summary, summaryVisible: vis(summary),
      summaryHeading: heading ? heading.textContent.trim() : '',
      focusInSummary: inSummary,
      activeTag: active ? active.tagName.toLowerCase() : '',
      summaryBeforeForm: !!(summary && form && (summary.compareDocumentPosition(form) & Node.DOCUMENT_POSITION_FOLLOWING)),
      summaryInMain: !!(summary && main && main.contains(summary)),
      h1Count: q('h1').length,
      links, inline,
      errorGroups: q('.govuk-form-group--error').length,
    };
  });
}

/** Run the checks against the state read above. Adds results to the collector `c`. */
export async function checkErrorPattern(page, c, scope, { expectErrors = true } = {}) {
  const s = await readErrorState(page);
  if (!expectErrors) {
    c.check(scope, 'no error summary shown', !s.hasSummary, 'Error summary present when none was expected');
    c.check(scope, 'title has no Error: prefix', !/^Error:/i.test(s.title), `Title is "${s.title}"`);
    return s;
  }
  c.check(scope, 'error summary is shown', s.hasSummary && s.summaryVisible, 'No visible .govuk-error-summary after submitting invalid answers');
  if (!s.hasSummary) return s;
  c.check(scope, 'summary is headed "There is a problem"', /^there is a problem$/i.test(s.summaryHeading), `Heading is "${s.summaryHeading}"`);
  c.check(scope, 'focus moved to the error summary', s.focusInSummary, `Focus is on <${s.activeTag}>, not in the error summary`);
  c.check(scope, 'page title starts with "Error:"', /^Error:/.test(s.title), `Title is "${s.title}"`);
  c.check(scope, 'summary is inside main, above the form', s.summaryInMain && s.summaryBeforeForm, 'Summary should be at the top of main, before the form');
  c.check(scope, 'exactly one h1', s.h1Count === 1, `${s.h1Count} h1 elements`);
  c.check(scope, 'summary has at least one link', s.links.length > 0, 'No links in the error summary');
  for (const l of s.links) {
    const n = `"${l.text}"`;
    c.check(scope, `link ${n} points to an existing element`, l.targetExists, `href "${l.href}" has no matching id on the page`);
    c.check(scope, `link ${n} targets the field, not a wrapper`, !l.targetExists || l.targetFocusable, `#${l.hash} is a <${l.targetTag}>, which cannot take focus`);
    const inl = s.inline.find((m) => m.text === l.text);
    c.check(scope, `link ${n} matches an inline message`, !!inl, 'No inline error message has the same text. Use the same wording in both places.');
  }
  for (const m of s.inline) {
    const n = `"${m.text}"`;
    c.check(scope, `inline ${n} has hidden "Error:" prefix`, m.hasHiddenPrefix, 'Add <span class="govuk-visually-hidden">Error:</span> inside the message');
    c.check(scope, `inline ${n} is tied to its field (aria-describedby)`, m.describedByControl, 'The control or fieldset must reference the message id in aria-describedby');
  }
  c.check(scope, 'inline messages equal summary items', s.inline.length === s.links.length, `${s.inline.length} inline vs ${s.links.length} summary items`, { advice: true });
  return s;
}

/** Activate each summary link with the keyboard and check focus lands on the field. */
export async function checkSummaryLinksMoveFocus(page, c, scope) {
  const count = await page.locator('.govuk-error-summary a').count();
  for (let i = 0; i < count; i++) {
    const link = page.locator('.govuk-error-summary a').nth(i);
    const text = (await link.textContent()).trim();
    await link.focus();
    await page.keyboard.press('Enter');
    await page.waitForTimeout(100);
    const info = await page.evaluate(() => {
      const a = document.activeElement;
      return { tag: a ? a.tagName.toLowerCase() : '', id: a ? a.id : '', type: a ? a.getAttribute('type') || '' : '' };
    });
    const isField = ['input', 'select', 'textarea'].includes(info.tag);
    c.check(scope, `Enter on "${text}" moves focus to the field`, isField, `Focus is on <${info.tag}${info.id ? ' #' + info.id : ''}> after activating the link`);
  }
}
