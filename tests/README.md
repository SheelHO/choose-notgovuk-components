# Tests

Three layers, from fast to slow. None of them replaces an accessibility audit, screen reader testing or research with users.

| Layer | Command | Needs | What it checks |
| --- | --- | --- | --- |
| Script tests | `python3 tests/test-scripts.py` | Python 3 | `content-check.py`, `evidence-pack.py` and `audit-ui.py` flag the planted problems in `fixtures/` and stay quiet on good input |
| Journey harness | `cd tests/journey-harness && npm install && npm test` | Node, Chrome | The templates in a real browser (Playwright): focus, titles, links, kept answers, keyboard, axe on error states, 320px |
| Your own pages | `node scripts/flow-check.mjs <url>...` | Node, Chrome, a running app | The validation pattern on your running question pages (see below) |

## flow-check.mjs: test your own running app

```sh
cd scripts && npm install
node flow-check.mjs http://localhost:3000/full-name http://localhost:3000/event-date
```

For each page it submits the form empty in Chrome and checks the GOV.UK validation pattern: an error summary headed "There is a problem" at the top of `main`, focus moved to it, the title starting "Error:", every summary link pointing at a real field and moving focus there with the keyboard, each inline message carrying a hidden "Error:" prefix and referenced by `aria-describedby`, the same wording in both places, one `h1`, axe on the error state, and focus moving again on a second failed submit. It does not fill in valid answers or test server-side validation, so also test the journey by hand and in your own end-to-end tests.

## What the harness found

Running the templates in a browser found five defects that the static render and the type checker had missed. All are fixed in the templates, and the harness fails if they come back:

1. Focus did not move to the error summary on a second failed submit of the same page (the effect watched the count of errors, not the errors).
2. In a client-routed app, clicking a summary link changed the URL but did not focus the field.
3. A date error such as "must include a month" linked to the day box. Errors can now name the box.
4. Answers were lost on error and when using a change link, because the radio and date templates had no way to take a value.
5. NotGovUK's `Checkboxes` ignores the `exclusive` option, so "None of these" could be ticked together with other options.

It also found that NotGovUK's stylesheet has no Exit this page styles, and that govuk-frontend's script adds a 1px sideways scroll at 320px next to the full-width button. The sensitive-service template documents both.

## Limits

- The harness renders on the client and does not test JavaScript-off behaviour or server-side validation.
- It runs in Chrome only. Test other browsers and devices separately.
- The journeys are the templates' own example content, not your service.
