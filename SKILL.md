---
name: notgovuk-service-ui
description: Turn a described user journey into government service UI built with NotGovUK React components, designed from GOV.UK Design System patterns and Service Manual guidance, then self-assess readiness against the 14-point Service Standard. Use for public or internal gov-style services, off gov.uk domains, Home Office and other departments.
version: 4
updated: "2026-11-30"
---

# NotGovUK service UI (Design System + Service Standard)

Two jobs in one skill:

1. **Build** accessible, assessable UI from a user journey. The person describes the journey; the skill decides the service shape, page sequence, patterns and components, so they do not have to research component choice.
2. **Self-assess** the result against the Service Standard and say honestly how likely it is to pass, and what is missing.

**Where decisions come from.** Service design, principles, patterns and content rules come from the GOV.UK Design System and Service Manual. NotGovUK is used only to pick the component that implements a pattern and to check that component's "when to use / when not to use". Never let NotGovUK's catalogue decide the design.

Note on the standard: it has **14 points** (the current Service Manual list), not 12. Use all 14.

## Offline references (read what you need, not all of it)

| File | Use it for |
| --- | --- |
| [reference/journey-to-ui.md](reference/journey-to-ui.md) | **Start here.** Journey intake, service shape, page sequence, need-to-pattern-to-component table, internal-service rules, UI spec format, worked examples |
| [reference/catalogue.md](reference/catalogue.md) | Which NotGovUK component, and when not to use it |
| [reference/classes.md](reference/classes.md) | Exports, CSS classes, modifiers (NotGovUK v0.19.5 snapshot) |
| [reference/source-guide.md](reference/source-guide.md) | Integration, Sass, imports, package pitfalls |
| [reference/design-system-practice.md](reference/design-system-practice.md) | Patterns, content rules, validation wording, accessibility (GOV.UK Frontend v6.6.0 era) |
| [reference/service-standard.md](reference/service-standard.md) | The 14 points, evidence expected, which parts the UI can influence |
| [reference/assessment-findings.md](reference/assessment-findings.md) | What real assessment reports penalised and praised |
| [reference/self-assessment.md](reference/self-assessment.md) | The self-assessment method, rating scale and report template |
| [scripts/audit-ui.py](scripts/audit-ui.py) | Automated scan of source for known Design System and accessibility anti-patterns |

Work offline by default. Browse only to refresh a fact that may have changed (a Design System page, a new Service Standard report), and say so.

## Build procedure

1. **Take the journey, not a component list.** Read [journey-to-ui.md](reference/journey-to-ui.md). From the person's description, infer audience, hosting domain, phase, steps and branches, data needed and why, and how often users repeat the task. Infer from the repo first; ask at most one question, only if the answer changes the design. Choose the service shape (linear, task list, eligibility check, repeat-use, staff case-working, sensitive), then write the one-row-per-page **UI spec** and show it before building, unless the request was clearly to just build.
2. **Choose the shell.** `Header`/`GovUKPage` only on `gov.uk/[service]`, `[service].service.gov.uk` or `[blog].blog.gov.uk`. Anywhere else, `GenericHeader`/`NotGovUKPage` (Home Office: `department="home-office"`). Services on service.gov.uk must use the GDS Transport font and GOV.UK branding. Do not mimic GOV.UK branding off-domain. In an existing shell, compose parts rather than nesting a second `Page`/`<main>`.
3. **Pick a Design System pattern before a component.** Question pages, check answers, confirmation, validation, start page, task list, ask-for-address/name/date/etc. The pattern decides page structure; the component is just a part. See design-system-practice.md section 2.
4. **Pick components** from catalogue.md and classes.md. Use `classModifiers`, not invented props. Use package Sass, not handwritten copies. Only import real exports.
5. **Write the content.** Sentence case, one question per page, the question is the `h1`, button labels name the action, error text says what is wrong and how to fix it (rules in design-system-practice.md section 3 and 5). Prefer plain English throughout.
6. **Cover the non-happy paths.** Validation errors, page not found, problem with the service, service unavailable, session timeout, empty states, the alternative contact route (phone, paper, assisted digital). Reports repeatedly fail services for missing these.
7. **Implement, don't just recommend.** If asked for a page or flow, build the smallest complete vertical slice in the existing repo (routes, loaders, shell, tests). Do not invent backend writes, links, permissions or data. Mark non-working actions as non-interactive and say what blocks them. Ask only where an irreversible or genuinely ambiguous decision is involved.
8. **Verify.** Run the app's checks, run `python3 scripts/audit-ui.py <src>`, and inspect desktop and mobile, keyboard-only, zoom, and error states. Then run the self-assessment below.

## Self-assessment (always finish with this)

Follow [reference/self-assessment.md](reference/self-assessment.md). In short:

1. Run the audit script on the UI source and fix every `error`, and every `warn` you cannot justify.
2. Walk the 14 points. For each, rate **Evidenced**, **Needs team evidence** or **Gap**, citing files, lines or artefacts, never assertion.
3. Report a RAG per point and an overall readiness view, then list the fixes ordered by how often assessors fail that point (point 5 accessibility, 8 iteration, 10 performance data, 4 simple to use lead the sample).
4. Fix what the UI can fix, re-run, and report what changed.

Be honest about limits. Code and UI can evidence only part of the standard. Points 1, 2, 3, 6, 7, 8, 9, 10, 12, 14 depend mainly on research, team, data and operations that a repo cannot prove. Say "Needs team evidence" and list exactly what to bring. **Never state or imply a guaranteed pass.** The right claim is "no known UI blockers found, with these evidence gaps".

## NotGovUK-specific judgement calls

- Assessors penalise UI that departs from core GOV.UK components without research (reports: mixed GDS and MOJ components, radios used where checkboxes were needed, custom navigation). NotGovUK's *official* components mirror the Design System. Its **Unofficial** components (Aside, Form, FormField, NavigationMenu, Page, SearchBox, StandaloneInput; Form, SearchBox and StandaloneInput are also marked experimental) have no Design System equivalent, so each needs a research or constraint justification in a beta or live assessment. Cookie banner and Notification banner are marked experimental in the catalogue, so check them against the current Design System pages. Prefer official components.
- NotGovUK is independent and not endorsed by HM Government. The framework is work in progress. A component recommendation is not a framework migration.
- NotGovUK tracks govuk-frontend. This skill's design guidance reflects Frontend v6.6.0 (October 2026); the class snapshot is NotGovUK v0.19.5. Check the installed versions and prefer local source when they differ.
- Internal (staff) services are assessed too (DWP Synergy was). Do not treat "internal" as exempt from accessibility, content or research expectations.

## Pitfalls

- Do not use `Header` or the GOV.UK logo/font off gov.uk domains. `GenericHeader` default coat cannot be removed with `logo={null}` in v0.19.5.
- Button variants use `classModifiers="secondary"`, not a boolean. `WidthContainer`, `VisuallyHidden`, `ButtonGroup` are not umbrella exports in v0.19.5.
- `Page` brings its own header, footer, main and skip link. Do not duplicate landmarks.
- Do not use `Panel` outside confirmation or interruption pages, `Select` as a first choice, a back link together with breadcrumbs, a notification banner for validation errors, or tabs as page navigation.
- Do not claim a component lacks styles before checking the app's Sass entry, bundler aliases and rendered classes (source-guide.md).
- Using the Design System does not make a service accessible. Accessibility needs an audit and assistive-technology testing with disabled users.
