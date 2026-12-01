# React templates

Starting points for the page types in [reference/journey-to-ui.md](../reference/journey-to-ui.md), written against **`@not-govuk/components` 0.19.5**.

| File | Page types |
| --- | --- |
| `Shell.tsx` | `NotGovUKPage` with `GenericHeader`, phase banner, back link, optional service navigation (off gov.uk or internal) |
| `StartPage.tsx` | Start page with `StartButton` |
| `QuestionPages.tsx` | Text, yes/no, choose-one with "I do not know", checkboxes with a "None of these" option, date; error summary with focus and field-level links; `pageTitle` helper. Answers are kept after an error |
| `ResultPages.tsx` | Results for a check-if-you-can service: can apply, cannot apply (normal pages, not errors) |
| `SensitiveService.tsx` | Exit this page (from `govuk-frontend`, since NotGovUK has none), interruption page, safety content page, a shell that puts the exit button on every page |
| `types.d.ts` | Type declaration for the `govuk-frontend` script the sensitive-service template uses |
| `CheckAnswersAndConfirmation.tsx` | Check answers (`SummaryList`, hidden change-link context) and confirmation (`Panel`) |
| `ErrorPages.tsx` | Page not found, problem with the service, service unavailable |
| `TaskListPage.tsx` | Task list for long multi-section transactions |
| `CaseWorking.tsx` | Staff case list (`Table`, `Tag`, `Pagination`) and decision page |

## What has been verified

- **Typechecked** with TypeScript 5 (strict) against the real package types. A deliberate bad-props test fails as it should (misspelt props, an invented `secondary` boolean).
- **Rendered** to HTML with `react-dom/server` inside a `StaticRouter`, with the package Sass compiled, then run through [`scripts/a11y-check.mjs`](../scripts/a11y-check.mjs). All 14 pages passed the WCAG-tied axe rules, the keyboard walk and the 320px reflow check. Advice remained: the back link sits outside a landmark (best practice, from `NotGovUKPage`), and the case-list table scrolls sideways at 320px (allowed for data tables under WCAG 1.4.10; check usability).

- **Run in a real browser with Playwright** (client JavaScript on): [`tests/journey-harness`](../tests/journey-harness/README.md) wires the question, check answers, confirmation, result and sensitive-service templates into a clickable journey and runs 185 checks. It found and fixed real defects the static render could not show (see the harness README).

## What has not been verified

- Server-rendered use with JavaScript off. The harness is client-rendered, so it cannot test that. Exit this page works as a plain link without JavaScript, but the Shift shortcut and the focus handling need it.
- No visual review, no screen reader testing, no real data. The pages are structure and wording, with placeholder content to replace from your research.
- Not tested with another router. The NotGovUK link components need a React Foundry or React Router context at runtime.
- The package logs `Invalid DOM property fill-rule` during server render. This is an upstream warning.

## Facts the templates rely on (from the package source, recheck after upgrades)

- `ErrorSummary` takes `items` (`{ href, children }`). It does not move focus to the summary, and a click on a summary link in a client-routed app changes the URL but does not focus the field. `Summary` in `QuestionPages.tsx` does both. Pass a new `errors` object on every failed submit, or focus will not move on a repeat failure.
- `Checkboxes` accepts `exclusive` on an option and then discards it, so nothing unticks the other boxes. `CheckboxesQuestion` does that itself.
- The NotGovUK stylesheet has no styles for exit-this-page, character-count, accordion or password-input, though the Design System has all four. Take Sass and script from `govuk-frontend` (a dependency of NotGovUK, 6.6.0 here).
- Input ids are generated from `name`: text `${name}-input`, radios `${name}-radio-0`, checkboxes `${name}-checkbox-0`, date `${name}-day`. The error summary must link to these, not to the wrapper.
- Variants use `classModifiers`, for example `Panel classModifiers="confirmation"`, `Radios classModifiers="inline"`, `Tag classModifiers="blue"`. `Radios` takes an `options` array that may include the string `'or'` as a divider.
- `Table` takes `data`, `headings` and `keys`. Cells may be React nodes.
- `Panel` has a `title` prop. `StartButton` takes `href`. `SubmitButton` accepts `preventDoubleClick`.

## Use

Copy the file you need into your app, replace the placeholder content, wire the form to your server, and re-run the checks. Keep the imports on the umbrella package (`@not-govuk/components`) unless you publish a standalone component.
