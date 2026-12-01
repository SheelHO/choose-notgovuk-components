# Self-assessment method

Purpose: judge, from what is actually in the repo and the artefacts the team can show, how likely the service is to meet the Service Standard, and say exactly what is missing. This is a readiness check, not a substitute for a real assessment, and it never promises a pass.

## Rating scale

| Rating | Meaning |
| --- | --- |
| **Evidenced** (green) | Concrete proof is in hand: code, tests, audit, published page, research artefact. Cite it. |
| **Needs team evidence** (amber) | The UI is consistent with the point, but proof lives outside the repo (research, metrics, process). List the exact artefacts to bring. |
| **Gap** (red) | Something checkable is missing or wrong. Name the fix. |

Never rate Evidenced from assertion. If you cannot cite a file, line, command output or document, it is at most Needs team evidence.

## Step 0: Does this service need an assessment?

Source: [Check if you need to meet the Service Standard or get an assessment](https://www.gov.uk/service-manual/digital-by-default/scope-of-the-standard) (read 2026-11-30). Apply this before anything else, and tell the person what you concluded and why. Do not decide it for them if the facts are unknown. List what to confirm with the department's assessment team.

- **Who must be assessed:** transactional services in **central government**. A service is transactional if users can exchange information, money, permission, goods or services, or submit personal information that changes a government record. This includes **internal services** used only by civil servants.
- **Volume decides the panel, not whether to assess.** More than **100,000** transactions a year, or civil servants in more than one organisation using it: cross-government panel. Everything else that needs assessment: department panel.
- **The 10,000 figure is a narrow exemption.** You can skip assessment only if you use an assured form-building platform **and** expect fewer than 10,000 transactions a year. The department may still require a lighter review (for example an expert design or content review).
- **Other routes in:** a service that does not meet the criteria can ask for a voluntary assessment. If assessment is a condition of spend-control approval, it is mandatory.
- **Adaptations:** non-transactional services (websites, calculators) need not publish the mandatory KPIs but should still collect data on task completion. Staff services can use a relaxed uptime approach with downtime outside office hours. Services not on GOV.UK can use Design System patterns but should not look like GOV.UK.
- **Not covered by the page:** rules for local government and other public bodies (local government is pointed to peer review via the LocalGov Digital Slack channel), and who makes the final call. Say so, and point to the department assessment team (or the #standard-assessments channel on cross-government Slack if there is none).

Even when no formal assessment applies, the self-assessment below is still a useful quality check.

## Step 1: Gather

- Phase (alpha, beta, live) and audience (public or staff). Expectations rise with phase: beta needs an accessibility audit and assistive-technology testing, a cookies page and accessibility statement before public beta, and published performance data for live.
- UI source root, routes, layout/shell, Sass entry, package versions (`@not-govuk/*`, govuk-frontend if present).
- Existing artefacts: research notes, accessibility audit, analytics setup, repo visibility and licence, runbooks, statement pages.

## Step 2: Run the automated audit

```sh
python3 scripts/audit-ui.py path/to/src            # human-readable
python3 scripts/audit-ui.py path/to/src --format json
```

It scans `.tsx`, `.jsx`, `.html`, `.njk`, `.scss` and `.css` for known anti-patterns and prints file, line, rule, severity and the Service Standard point it threatens. Exit status 1 means at least one `error`. A clean run does not prove accessibility. It catches only a fraction of issues (the Design System team cites about 30% for automated tools).

Fix each `error`. For each `warn`, either fix or write down the research or constraint that justifies it.

## Step 2b: Run the accessibility check on the running app

```sh
cd scripts && npm install                      # axe-core + playwright-core, no browser download
node a11y-check.mjs http://localhost:3000/ http://localhost:3000/full-name [--json]
```

It opens each page in a real Chrome or Chromium (set `CHROME_PATH` if needed) and runs axe-core with WCAG 2.0, 2.1 and 2.2 A and AA rules, a 320px reflow check, a keyboard walk (first stop should be a skip link, every stop needs a visible focus indicator, no positive tabindex), and one-h1, title and lang checks. WCAG-tied failures, keyboard problems and page-level overflow fail the check (exit 1). Best-practice-only findings and data tables that scroll sideways are reported as advice. Include error states: submit each form empty and with bad input, then check the error page too. Pages that need sign-in must be checked from an authenticated session or from rendered HTML.

It cannot test screen reader announcements, focus management driven by client script on a static render, content quality, or what real users find hard.

## Step 2b+: Check the error pattern and the wording

```sh
node scripts/flow-check.mjs http://localhost:3000/full-name http://localhost:3000/event-date
python3 scripts/content-check.py path/to/src
```

`flow-check.mjs` submits each question page empty in Chrome and checks the validation pattern, including focus on the summary and on the field, the "Error:" title, and axe on the error state. `content-check.py` checks the wording against the GOV.UK style guide. Fix each `warn`, and read each `info` and judge it. Both are static or scripted: they find likely problems and say nothing about whether users understand the service.

## Step 2c: Generate the evidence pack

```sh
python3 scripts/evidence-pack.py spec.md --service "<name>" --phase <phase> --out evidence/
```

It reads the UI spec table and drafts `deviation-log.md` (every Unofficial, experimental, custom or use-with-care component and the shell), `research-questions.md` (per page, from its pattern and components) and `show-and-tell.md`. Treat the outputs as prompts. Rate point 13 Evidenced only once the deviation log is filled in with real justifications. It lists only components named in the spec, so check the built UI too (the audit script's `unofficial` rule helps).

## Step 3: Manual checks the script cannot do

Do these against the running app (desktop and mobile widths, keyboard only, 200% zoom, JS disabled where the pattern supports it):

- One question per page. The `h1` is the question. Back link on question pages. No breadcrumbs with a back link.
- Submit with empty and invalid input. An error summary appears at the top with focus on it, headed "There is a problem", each item links to its field, the page title starts with "Error:", inline messages match the summary, user input is kept.
- Tab order matches visual order. Focus is visible and not hidden. Skip link works and targets `main`.
- Check answers page exists before submission where answers are collected, with change links that have hidden context.
- Confirmation page: panel, reference number, what happens next, contact route, feedback.
- Failure pages exist and are plain: page not found, problem with the service, service unavailable, session timeout.
- Cookies page and consent behaviour are in place if any non-essential cookie is set (structure in [content-packs.md](content-packs.md) section 1). First visit defaults to "No"; no non-essential cookie is set before consent.
- Emails, texts and letters follow the rules in content-packs.md sections 4 and 5, and the service has one list of every message it sends.
- Phase banner on service.gov.uk services in alpha or beta.
- Alternative route is visible: phone, post or assisted digital, with hours and cost.
- Content: sentence case, plain English, descriptive links, button labels name the action, no jargon or internal codes in user messages.
- A screen reader pass on at least one key flow, and a test at 320px width.

## Step 4: Score the 14 points

Use this table. "UI evidence" is what you can check from the repo and running app. "Bring" is what the team must supply.

| # | Point | UI evidence you can check | Bring (team evidence) |
| --- | --- | --- | --- |
| 1 | Understand users and needs | Research-driven copy; analytics hooks present | Research plan and findings, personas or needs in users' words, research with people with access needs |
| 2 | Solve a whole problem | Start and end links, no dead ends, no duplicate data entry, adjacent-service links | Journey map before and after the service, scope rationale, alternatives considered |
| 3 | Join up across channels | Phone, post and assisted-digital route shown; wording matches letters and emails | Offline touchpoints tested, front-line staff involvement, channel plans |
| 4 | Simple to use | Design System patterns followed, audit and content-check scripts clean, flow-check passes on every question page, mobile layouts, error handling complete, content rules met | Usability test results across rounds and devices, task success evidence |
| 5 | Everyone can use it | Semantic HTML, labels, focus, contrast, error pattern, no placeholder labels, WCAG 2.2 checks, accessibility statement page ([content-packs.md](content-packs.md) section 2), Welsh/other language if applicable | Independent audit against WCAG 2.2 AA with fixes verified, assistive-technology user testing on the real build, assisted digital support |
| 6 | Multidisciplinary team | n/a | Roles including content designer, interaction designer, researcher, service owner; post-live resourcing |
| 7 | Agile ways of working | Small, frequent commits and releases visible in history | Ways of working, governance, show-and-tells, roadmap |
| 8 | Iterate and improve frequently | Component-based UI, tests, CI that make change cheap | Changes made because of research or analytics, a cadence, a backlog |
| 9 | Secure and private | No secrets in client code, dependency audit, secure cookies, CSP, minimal data collection, no sensitive data in URLs or logs, usable security flows | Threat model, security plan, DPIA, pen test, third-party due diligence |
| 10 | Success and performance data | Analytics events for start, completion, drop-off, errors, with consent handled (see [performance-data.md](performance-data.md) section 4) | KPI framework tied to user needs, baselines for the 4 mandatory KPIs (completion rate, user satisfaction, cost per transaction, digital take-up), published data plan, monthly publication |
| 11 | Right tools and technology | Standard HTML/CSS/JS, progressive enhancement where practical, performance budget | Build-or-buy decisions, total cost of ownership, legacy plan, AI use disclosure |
| 12 | Open source code | Repo visibility, licence file, no secrets | Open repo from alpha or beta, or an explicit reason it is closed |
| 13 | Open standards, common components, patterns | Official components and patterns used; deviations listed; Unofficial components justified | Deviation log, contributions to the Design System, open data or API standards |
| 14 | Reliable service | Error and outage pages, front-end performance, client error monitoring, cross-browser tests | Uptime and monitoring, support and operating model, handover, release process |

Score each as Evidenced / Needs team evidence / Gap.

## Step 5: Overall readiness view

Use cautious language:

- **No UI blockers found**: audit clean, manual checks pass, no Gap on 4, 5, 13.
- **UI blockers**: any Gap on 4, 5 or 13, or any audit error. These are the points most within the build team's control.
- **Not ready to assess**: any of 1, 5, 10 with no evidence at all for the phase. These were the common Not met ratings in the sample (accessibility audit missing, no live-user research, no performance framework).

Always add: "Whether the service passes depends on evidence from research, the team and operations that this check cannot see."

## Step 6: Report template

```markdown
# Service Standard self-assessment: <service>, <phase>, <date>

**Scope checked:** <routes/paths>, <versions>, <what was run>
**Overall:** <No UI blockers found | UI blockers | Not ready to assess> (not a guarantee of passing)

## Rating by point
| # | Point | Rating | Evidence or gap | Fix or bring |
| --- | --- | --- | --- | --- |
| 1 | ... | Needs team evidence | ... | ... |
...

## Automated audit
<counts of error/warn/info by rule; link to JSON>

## Top fixes, in order
1. <fix> (point N, file:line)
...

## Evidence the team should bring
- <artefact> (point N)

## Assumptions and limits
- <anything inferred, not verified; what was not tested>
```

## Step 7: Fix and re-run

Fix the Gaps the UI can fix, re-run the audit and the manual checks, and update the report with what changed. Stop and ask only when a fix needs a product or policy decision (for example, whether a data item is needed at all).

## Phase expectations (from the Service Manual)

- **Alpha:** prototypes testing the riskiest assumptions; research and needs; whole-problem scoping. Prototype on core components so research is not wasted.
- **Beta:** capacity to iterate; early performance data; accessibility audit, assistive-technology research and fixes; cookies page and accessibility statement before public beta; non-digital channels planned; secure and open code. Allow at least six weeks to book an assessment.
- **Live:** run at scale in public beta first; published performance data; accessibility statement; evidence of continuing improvement and reliable operation. Live expectations beyond the Service Manual's beta guidance are partly inferred from the standard.
