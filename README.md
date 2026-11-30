# NotGovUK service UI

A skill for building government service UI with [NotGovUK](https://not-gov.uk/) React components, following the [GOV.UK Design System](https://design-system.service.gov.uk/) patterns and content rules and the [14-point Service Standard](https://www.gov.uk/service-manual/service-standard), then self-assessing likely assessment readiness.

It extends [choose-notgovuk-components](https://github.com/SheelHO/choose-notgovuk-components), keeping its offline component catalogue, class map and source guide.

## What is in it

- `SKILL.md`: build procedure, self-assessment procedure, NotGovUK judgement calls and pitfalls
- `reference/journey-to-ui.md`: describe a user journey and get the service shape, page sequence, patterns and components, with rules from the Government Design Principles and the Service Manual, internal-service adaptations and two worked examples
- `reference/catalogue.md`, `classes.md`, `source-guide.md`: NotGovUK components, classes and integration (v0.19.5 snapshot), used only to choose and implement components
- `reference/design-system-practice.md`: Design System styles, patterns, components, accessibility and content rules (Frontend v6.6.0 era, researched 30 Nov 2026)
- `reference/service-standard.md`: the 14 points, evidence expected, and UI-relevant parts
- `reference/assessment-findings.md`: what 11 real assessment reports (Red, Amber, Green) rewarded and penalised, with report URLs
- `reference/self-assessment.md`: rating scale, manual checks, scoring table, report template
- `scripts/audit-ui.py`: static scan for known anti-patterns (no dependencies, Python 3)

## Install

Pi: `git clone <this repo> ~/.pi/agent/skills/notgovuk-service-ui`. For Claude, place the folder where your client loads skills (for example `.claude/skills/notgovuk-service-ui/`).

## Run the audit

```sh
python3 scripts/audit-ui.py path/to/src
python3 scripts/audit-ui.py path/to/src --format json
```

## Limits

- The Service Standard has 14 points, not 12.
- A repo can evidence only part of the standard. Research, team, metrics and operations need evidence from the team. The self-assessment reports "Needs team evidence" for those and never promises a pass.
- The assessment findings come from a sample of 11 of 504 reports, so they are indicative only. Refresh them using the method at the end of `assessment-findings.md`.
- Not affiliated with NotGovUK, GOV.UK or HM Government. Check current package APIs and official brand guidance before production use.
