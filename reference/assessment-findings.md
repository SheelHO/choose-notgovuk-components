# What Service Standard assessments reward and penalise

Source: [GOV.UK Service Standard reports](https://www.gov.uk/service-standard-reports) (504 reports listed on 2026-11-30). Reports read for this file: **11**, chosen to span Red, Amber and Green across alpha, beta and live. This is an indicative sample, not statistics. Ratings below are paraphrased from the published reports. Re-read the live reports before relying on a specific finding. The finder supports filters for result (Met, Not met, Red, Amber, Green) and stage, plus an Atom feed.

## Reports read

| Service | Dept | Stage | Result | Assessed | URL |
| --- | --- | --- | --- | --- | --- |
| View or share your DBS result | HO/DBS | Beta | Red | 23 Mar 2026 | https://www.gov.uk/service-standard-reports/ho-view-or-share-your-dbs-result-beta-assessment-report |
| Self Assessment Cessation | HMRC | Beta | Red | 2 Apr 2025 | https://www.gov.uk/service-standard-reports/hmrc-self-assessment-cessation-beta |
| Find Information about Products and Services | DfE | Beta | Red | 15 Dec 2025 | https://www.gov.uk/service-standard-reports/find-information-about-products-and-services |
| Make an export declaration online | HMRC | Live | Red | 16 Jul 2025 | https://www.gov.uk/service-standard-reports/make-an-export-declaration-online-live-assessment-report |
| Assess and manage your council's cyber resilience | MHCLG | Alpha | Red | 14 May 2026 | https://www.gov.uk/service-standard-reports/assess-and-manage-your-councils-cyber-resilience-alpha-assessment-report |
| Synergy Absence and Expenses (internal) | DWP | Alpha reassessment | Amber | 28 Jul 2026 | https://www.gov.uk/service-standard-reports/dwp-synergy-absence-and-expenses-alpha-reassessment |
| Personal Tax Account | HMRC | Beta | Amber | 8 Sep 2026 | https://www.gov.uk/service-standard-reports/hmrc-personal-tax-account-beta-assessment-report |
| Domestic Licensing (Temporary Event Notices) | DBT | Beta | Amber | 23 Sep 2026 | https://www.gov.uk/service-standard-reports/dbt-domestic-licensing-beta-assessment-report |
| Get Into Teaching | DfE | Public beta | Green | 3 Apr 2025 | https://www.gov.uk/service-standard-reports/get-into-teaching |
| Change my address and replace my driving licence | DVLA | Beta | Green | 11 Sep 2025 | https://www.gov.uk/service-standard-reports/change-my-address-and-replace-my-lost-stolen-damaged-or-destroyed-driving-licence |
| Register a birth | HO | Alpha | Green | 1 Jul 2026 | https://www.gov.uk/service-standard-reports/register-a-birth |

Data quirk: the export declaration report gives its date as 16 July 2025 in the text and 16/07/2024 in its summary table.

## How often each point was a problem (11 reports)

"Problem" means rated Partly/Amber or Not met/Red.

| Point | Problem | Of which Not met |
| --- | --- | --- |
| 5 Everyone can use it | 7 | 2 |
| 8 Iterate and improve | 6 | 0 |
| 10 Success and performance data | 6 | 1 |
| 4 Simple to use | 5 | 2 |
| 1 Understand users | 4 | 1 |
| 3 Join up across channels | 4 | 0 |
| 6 Multidisciplinary team | 3 | 0 |
| 9 Secure and private | 3 | 0 |
| 14 Reliable service | 3 | 1 |
| 2 Whole problem | 2 | 0 |
| 7 Agile | 2 | 0 |
| 12 Open source | 2 | 1 |
| 13 Open standards, components, patterns | 2 | 0 |
| 11 Right tools | 1 | 0 |

Points 4 and 5 are the ones a UI most directly controls, and between them they produced four of the eight Not met ratings. A Red result needs a reassessment on the red points before the service moves on.

## Recurring reasons for Amber or Red (ranked, with an "avoid this" rule)

1. **No completed accessibility audit, or audit findings unfixed or unverified.** Avoid: commission an audit against WCAG 2.2 AA, fix and retest before the assessment. (HMRC cessation, DBT, HMRC export)
2. **No testing with assistive-technology users or people with access needs; testing only in prototypes.** Avoid: test the real build with screen reader, magnifier, speech recognition and keyboard users, including neurodivergent users, not just visual impairment. (MHCLG, DBT, DWP Synergy, HO Register a birth, DfE)
3. **No performance framework: success not defined, metrics not tied to user needs, no analytics driving iteration.** Avoid: define KPIs and hypotheses, instrument the journey (starts, completions, drop-off), and show a change made because of the data. (MHCLG, HMRC cessation, HMRC export, DVLA, DBT)
4. **Prototype or build departs from core GOV.UK components without research.** Avoid: start from core components and patterns, and only deviate with evidence. (MHCLG used GDS start buttons with MOJ alert panels and extra cards.)
5. **Wrong component for the question.** Avoid: radios only for a single answer, checkboxes for several. Do not nest conditional reveals. (HMRC export, MHCLG)
6. **Weak error handling.** Avoid: validate business rules early in the journey, make messages name the exact fields and say how to fix them, and never make users re-journey to fix one error. Show the error summary in the right place. (HMRC export, MHCLG)
7. **Content overload.** Avoid: duplicated captions, labels and links, long start pages, guidance that is not tested, links out to policy pages users do not read. (MHCLG, DBT, HMRC export)
8. **Question pages that break the h1 pattern.** Avoid: the question is the page heading; no second competing instruction. Guidance placed between label and input may not be announced by screen readers. (HMRC export, MHCLG)
9. **Vague link and label text.** Avoid: "more details", repeated links, unclear question wording. (HMRC export, HMRC cessation)
10. **No plan beyond the digital journey.** Avoid: show the assisted-digital route, phone or paper fallback, consistent wording across channels, and what users see when the service is down. (MHCLG, DfE, DBS, HMRC export)
11. **Limited mobile or device testing.** Avoid: test across devices and breakpoints, not just desktop. (HMRC PTA)
12. **Welsh or other language versions untested.** Avoid: research the translated journey as well as the English one. (DBS)
13. **Unjustified personal data collection.** Avoid: collect only data with a demonstrated need (sex at birth, gender) and check wording with the data owner. (DBS, HO Register a birth)
14. **No operating model, outage messaging or live-support handover.** Avoid: define who runs the service after the team moves on, and explain scheduled unavailability on the maintenance page. (DfE, DBS, HMRC export)
15. **Source code not open.** Avoid: a public repository with a licence from beta, or an explicit explanation of why not. (DBS Not met; DBT Partly; Synergy cites proprietary constraints)

## UI and front-end findings in detail

- **Design System use.** Reports praise reuse of established patterns and shared service patterns (DVLA, DBT, Register a birth). Reports criticise misapplied patterns and non-core components (HMRC export, MHCLG). Where a report asks for Design System alignment without naming patterns, expect the panel to ask which patterns you used and why.
- **Accessibility.** The best evidence is testing with real users (DVLA tested screen readers, motor impairments, colour blindness and cognitive load). Weak evidence is an audit report alone, or tests on Figma prototypes that cannot be used with assistive technology.
- **Content.** Plain English is checked through peer review and tools in the Green report (Get Into Teaching). Panels want user needs written in users' own words and unsupported content removed. Start pages that carry eligibility, guidance and licensing detail were flagged for cognitive load.
- **Errors and recovery.** Late validation, opaque error codes and out-of-service re-entry of data were penalised. Post-submission pages should say status, next steps and that submission is not approval.
- **Navigation.** Navigation that appears late in the journey (an "Annual assessment" link) gets missed. Keep it predictable and explain locked sections.
- **Dashboards.** Untested dashboards and untested manager or edge-case screens were flagged before private beta.
- **Prototypes.** Panels expect research prototypes to use core components. Test the real configured service where possible.

## What Green reports evidenced

- Regular research cadence with a broad mix of users, and insights visibly feeding changes (Get Into Teaching, DVLA).
- Accessibility tested directly with users, not only by audit (DVLA).
- Established design patterns, repeated usability rounds (DVLA, DBT).
- Content practice: peer review, plain-English tools, content designers on the team (Get Into Teaching).
- Strong data culture: GA4 plus BigQuery, work with CDDO on benchmarking (Get Into Teaching). The one gap DVLA still had was a performance framework (point 10).
- All front-end code open source (Get Into Teaching), public repositories linked (DVLA).
- A textbook agile approach with evidence of several design iterations in three months (Register a birth).

## Internal and off-domain notes

- Internal staff services are assessed. DWP Synergy, an internal HR and finance service on Oracle, was reassessed at alpha. Panels asked for end-to-end accessibility testing in the configured product with assistive-technology users, usability testing of line-manager screens, testing in real work settings (prisons, field sites, remote locations), and an explanation of design governance across four departments and across vendor updates.
- None of the reports read covers an off-gov.uk NotGovUK service. Do not assume assessors will treat NotGovUK components as core GOV.UK components. Be ready to show the mapping from each component to its Design System equivalent and the research behind any Unofficial component.
- Home Office: the Register a birth report is Green at alpha, notably reusing a shared platform and patterns across register services.

## Refreshing this file

To update, fetch https://www.gov.uk/service-standard-reports (and `?page=N`), filter by result, read ten or more reports focusing on recent Red and Amber ones, and re-tally by point. Record sample size and report URLs as above.
