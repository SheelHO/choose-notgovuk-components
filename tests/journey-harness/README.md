# Journey harness

A small clickable journey built from `../../templates` and driven by Playwright in a real Chrome. It exists to test the templates, not to be a starting point for a service.

```sh
npm install
npm test                 # builds dist/ then runs journey.mjs
node journey.mjs --json  # machine-readable results
npm run typecheck        # strict TypeScript against the real package types
```

Needs Node and Chrome or Chromium (`CHROME_PATH` if it is not in a standard place). `playwright-core` does not download a browser.

Routes: `/` start, `/full-name`, `/has-premises`, `/event-size`, `/event-date`, `/check-answers`, `/confirmation` (a linear transaction), `/vehicles`, `/result-yes`, `/result-no` (check if you can), `/sensitive`, `/sensitive/report`, `/sensitive/safety` (sensitive service), and a not found page for anything else.

Checks (185): title and `h1` on each page; the full validation pattern on empty and invalid input for text, radios, checkboxes and date (empty, partial, impossible, in the past); focus on the summary, and on the field when a summary link is activated with the keyboard; answers kept after an error, after Back, and through a change link; no pre-selected radios; change links with hidden context; "None of these" clearing the other boxes and the reverse; Exit this page present on every sensitive page, styled, before the content, working on click and on pressing Shift three times; axe (WCAG 2.0 to 2.2 A and AA) on every error and result state; no sideways scroll at 320px; no console errors.

Validation in `app.tsx` runs in the browser to keep the harness small. A real service must also validate on the server.
