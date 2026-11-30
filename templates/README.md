# React templates

Starting points for the page types in [reference/journey-to-ui.md](../reference/journey-to-ui.md), written against **`@not-govuk/components` 0.19.5**.

| File | Page types |
| --- | --- |
| `Shell.tsx` | `NotGovUKPage` with `GenericHeader`, phase banner, back link, optional service navigation (off gov.uk or internal) |
| `StartPage.tsx` | Start page with `StartButton` |
| `QuestionPages.tsx` | Text, yes/no, choose-one with "I do not know", date; error summary with focus and field-level links; `pageTitle` helper |
| `CheckAnswersAndConfirmation.tsx` | Check answers (`SummaryList`, hidden change-link context) and confirmation (`Panel`) |
| `ErrorPages.tsx` | Page not found, problem with the service, service unavailable |
| `TaskListPage.tsx` | Task list for long multi-section transactions |
| `CaseWorking.tsx` | Staff case list (`Table`, `Tag`, `Pagination`) and decision page |

## What has been verified

- **Typechecked** with TypeScript 5 (strict) against the real package types. A deliberate bad-props test fails as it should (misspelt props, an invented `secondary` boolean).
- **Rendered** to HTML with `react-dom/server` inside a `StaticRouter`, with the package Sass compiled, then run through [`scripts/a11y-check.mjs`](../scripts/a11y-check.mjs). All 14 pages passed the WCAG-tied axe rules, the keyboard walk and the 320px reflow check. Advice remained: the back link sits outside a landmark (best practice, from `NotGovUKPage`), and the case-list table scrolls sideways at 320px (allowed for data tables under WCAG 1.4.10; check usability).

## What has not been verified

- Not run in a browser with client JavaScript, so the focus-on-error behaviour in `QuestionPages.tsx` is untested. Test it in your app.
- No visual review, no screen reader testing, no real data. The pages are structure and wording, with placeholder content to replace from your research.
- Not tested with another router. The NotGovUK link components need a React Foundry or React Router context at runtime.
- The package logs `Invalid DOM property fill-rule` during server render. This is an upstream warning.

## Facts the templates rely on (from the package source, recheck after upgrades)

- `ErrorSummary` takes `items` (`{ href, children }`) and does not move focus itself, so `Summary` in `QuestionPages.tsx` does.
- Input ids are generated from `name`: text `${name}-input`, radios `${name}-radio-0`, checkboxes `${name}-checkbox-0`, date `${name}-day`. The error summary must link to these, not to the wrapper.
- Variants use `classModifiers`, for example `Panel classModifiers="confirmation"`, `Radios classModifiers="inline"`, `Tag classModifiers="blue"`. `Radios` takes an `options` array that may include the string `'or'` as a divider.
- `Table` takes `data`, `headings` and `keys`. Cells may be React nodes.
- `Panel` has a `title` prop. `StartButton` takes `href`. `SubmitButton` accepts `preventDoubleClick`.

## Use

Copy the file you need into your app, replace the placeholder content, wire the form to your server, and re-run the checks. Keep the imports on the umbrella package (`@not-govuk/components`) unless you publish a standalone component.
