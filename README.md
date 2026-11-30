# NotGovUK service UI

A skill for building government service UI with [NotGovUK](https://not-gov.uk/) React components, following the [GOV.UK Design System](https://design-system.service.gov.uk/) patterns and content rules and the [14-point Service Standard](https://www.gov.uk/service-manual/service-standard), then self-assessing likely assessment readiness.

It extends [choose-notgovuk-components](https://github.com/SheelHO/choose-notgovuk-components), keeping its offline component catalogue, class map and source guide.

## What is in it

- `SKILL.md`: build procedure, self-assessment procedure, NotGovUK judgement calls and pitfalls
- `reference/journey-to-ui.md`: describe a user journey and get the service shape, page sequence, patterns and components, with rules from the Government Design Principles and the Service Manual, internal-service adaptations and two worked examples
- `reference/catalogue.md`, `classes.md`, `source-guide.md`: NotGovUK components, classes and integration (v0.19.5 snapshot), used only to choose and implement components
- `reference/design-system-practice.md`: Design System styles, patterns, components, accessibility and content rules (Frontend v6.6.0 era, researched 30 Nov 2026)
- `reference/service-standard.md`: the 14 points, evidence expected, and UI-relevant parts
- `reference/assessment-findings.md`: what 38 real assessment reports (12 Red, 19 Amber, 7 Green) rewarded and penalised, tallied by point, with report slugs
- `templates/`: React page templates typechecked against `@not-govuk/components` 0.19.5 and axe-checked (see `templates/README.md` for what is and is not verified)
- `reference/performance-data.md`: Service Standard point 10: the four mandatory KPIs and how to calculate them, a KPI framework, an analytics event plan and a plan template
- `reference/content-packs.md`: cookies page, accessibility statement, privacy notice, email, text and letter templates, and an error and failure wording bank
- `scripts/evidence-pack.py`: turns the UI spec table into a deviation log, research questions per page and a show-and-tell outline (no dependencies, Python 3)
- `scripts/content-check.py`: wording check against the GOV.UK style guide (words to avoid, sentence case, "to" in ranges, no ordinal dates, no `.00`, sentences over 25 words, button and link text)
- `scripts/flow-check.mjs`: Playwright check of the validation pattern on your running question pages
- `tests/`: script tests (`python3 tests/test-scripts.py`) and a Playwright journey harness that runs the templates in a real browser
- `scripts/a11y-check.mjs`: axe-core, keyboard, focus and 320px reflow checks in a real Chrome
- `reference/self-assessment.md`: rating scale, manual checks, scoring table, report template
- `scripts/audit-ui.py`: static scan for known anti-patterns (no dependencies, Python 3)

## Install

Pi: `git clone <this repo> ~/.pi/agent/skills/notgovuk-service-ui`. For Claude, place the folder where your client loads skills (for example `.claude/skills/notgovuk-service-ui/`).

## Run the audit

```sh
python3 scripts/audit-ui.py path/to/src
python3 scripts/audit-ui.py path/to/src --format json
```

## Check the wording and the error pattern

```sh
python3 scripts/content-check.py path/to/src                 # style guide wording
node scripts/flow-check.mjs http://localhost:3000/full-name  # error pattern in Chrome (npm install in scripts/ first)
python3 tests/test-scripts.py                                # the skill's own script tests
(cd tests/journey-harness && npm install && npm test)        # templates in a real browser
```

## Generate an evidence pack

```sh
python3 scripts/evidence-pack.py spec.md --service "<name>" --phase beta --out evidence/
```

`spec.md` holds the UI spec table from `reference/journey-to-ui.md` section 9. The outputs are drafts and prompts, not evidence.

## Limits

- The Service Standard has 14 points, not 12.
- A repo can evidence only part of the standard. Research, team, metrics and operations need evidence from the team. The self-assessment reports "Needs team evidence" for those and never promises a pass.
- The assessment findings come from 38 of about 503 reports, weighted to Red and Amber, so they show relative weight between points and not prevalence. Refresh them using the method at the end of `assessment-findings.md`.
- The content packs are structure and starter wording. They are not legal advice. The privacy notice and accessibility statement need your data protection officer and accessibility lead, and the model statement's legal wording must be copied from the current source. The performance data kit reflects the Service Manual pages as read on 2026-11-30, which give no formula for the user satisfaction percentage.
- The templates are structure and wording, not designed screens. They are typechecked, axe-checked on a static render, and run in Chrome by the journey harness (client rendered, Chrome only). They are not tested with a screen reader, with JavaScript off, or with real users.
- `content-check.py` is heuristic. It follows the style guide's word lists and rules but cannot judge whether content meets user needs. The style guide sets no reading age target, so readability figures are information only.
- Not affiliated with NotGovUK, GOV.UK or HM Government. Check current package APIs and official brand guidance before production use.
