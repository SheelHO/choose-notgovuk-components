# What Service Standard assessments reward and penalise

Source: [GOV.UK Service Standard reports](https://www.gov.uk/service-standard-reports) (about 503 reports listed on 2026-11-30). Reports read for this file: **38** (12 Red, 19 Amber, 7 Green), across alpha, beta and live, 2024 to 2026.

**Read this caveat first.** The sample is deliberately weighted to Red and Amber reports, because those teach what to avoid. So the frequencies below overstate how often a problem occurs across all reports. They show relative weight between points, not prevalence. Ratings are paraphrased from the published reports. One report (DWP One Customer View reassessment) rated only 7 points, so denominators differ slightly. Re-read the live reports before relying on a specific finding.

## How often each point was a problem

"Problem" means rated Partly/Amber or Not met/Red.

| Point | Problem | Not met |
| --- | --- | --- |
| 5 Everyone can use it | 28 of 38 (73%) | 6 |
| 4 Simple to use | 19 of 38 (50%) | 7 |
| 1 Understand users | 18 of 37 (49%) | 4 |
| 10 Success and performance data | 18 of 38 (47%) | 3 |
| 8 Iterate and improve | 17 of 38 (45%) | 3 |
| 3 Join up across channels | 17 of 38 (45%) | 2 |
| 2 Whole problem | 15 of 38 (39%) | 1 |
| 6 Multidisciplinary team | 12 of 37 (32%) | 3 |
| 12 Open source code | 11 of 38 (29%) | 2 |
| 9 Secure and private | 11 of 37 (30%) | 2 |
| 7 Agile | 10 of 37 (27%) | 2 |
| 14 Reliable service | 10 of 37 (27%) | 2 |
| 11 Right tools | 5 of 37 (14%) | 2 |
| 13 Open standards, common components, patterns | 5 of 37 (14%) | 1 |

There were 40 Not met ratings. Point 4 (7) and point 5 (6) produced the most, ahead of point 1 (4), then points 6, 8 and 10 (3 each). Points 4 and 5 are the ones a UI most directly controls. A Red result means reassessing the red points before the service moves on, and spend-control approval is usually a condition too.

## Recurring reasons for Amber or Red (ranked) with an "avoid this" rule

1. **Accessibility not shown on the real build.** No completed audit, audit findings unfixed or unverified, or no testing with assistive-technology users and people with a range of access needs (not just visual impairment). Avoid: commission an audit against WCAG 2.2 AA, fix and retest, and test the live-like build with disabled users, including neurodivergent users and people with low digital skills. (Beneficial owner, Evaluation registry, MTD, EPR packaging, LITE, GLU, SIA, DBT, HMRC cessation, Magistrates, MyDefence, DEFRA DSF)
2. **Accessibility evidence from the wrong source.** Findings from prototypes or tool reports alone do not count. Avoid: do not rely on Figma tests, vendor tools, internal reviews or proxy users in place of disabled users on the real service. (DWP Synergy, GLU, DfE FETA, Companies House)
3. **Happy path only.** Demos and tests covered the best case. Avoid: test errors, unhappy paths, ineligible users, dead ends and recovery. (HMRC export, LITE, Tax account, Low earners, SIA)
4. **Journey stops at the screen edge.** The offline, phone, post and assisted digital routes were untested, or letters and agent scripts did not match the digital wording. Avoid: show the full journey across channels and keep wording consistent. (SIA, MyDefence, Magistrates, DWP find a job replacement, EPR packaging, HMRC export)
5. **No performance framework.** Success is undefined, KPIs not tied to user needs, no analytics driving iteration, no published-data plan. Avoid: define KPIs and hypotheses, instrument start, completion, drop-off and errors, and show a change driven by the data. (MHCLG, HMRC cessation, HMRC export, DVLA, DBT, MyDefence, Low earners, EPR packaging, IPO)
6. **Components and patterns not justified.** Departures from core components without research (MHCLG mixed GDS and MOJ components, a notification banner adapted as a table). Standard patterns used without testing against alternatives (dates, Select, double email entry), and findings not shared back to the Design System. Avoid: start from core patterns, record each deviation and the evidence, contribute back. (MHCLG, DWP compensation recovery, Companies House, HMRC export)
7. **Wrong component or weak form logic.** Radios where checkboxes were needed, nested conditional reveals, business rules applied only at the end, repeated manual entry, eligibility questions too late. Avoid: pick by the catalogue's when/when-not rules, validate early, and ask eligibility first. (HMRC export, MHCLG, MTD, DWP compensation recovery)
8. **Errors that do not help.** Opaque error codes, summaries misplaced, messages that do not name the field. Avoid: the validation pattern, with focus on the summary and one message in both places. (HMRC export, MHCLG, DEFRA DSF advised more bespoke error messages)
9. **Content overload and jargon.** Duplicated captions and links, content-heavy start pages, unexplained acronyms, policy or internal language, a service name that could be misread ("Accept your..."), confusing letters. Avoid: strip back, plain English, test the wording, spell out acronyms. (MHCLG, DBT, TSS, Tax account, Low earners, LITE, Proof of benefit)
10. **Missing safeguards for users who fail the happy path.** No alternative-format letters, no non-phone route when identity checks fail (only 50 to 60% passed in one case), accessibility contact details buried in the statement, PDF downloads not accessible. Avoid: offer alternative formats and a non-digital route, and make help easy to find. (Proof of benefit, LITE, IPO)
11. **Mobile and device testing thin.** Avoid: test across devices and breakpoints, including dashboards and tables. (HMRC PTA, Tax account)
12. **Welsh or other language versions untested.** Avoid: research the translated journey. (DBS)
13. **Unjustified personal data, weak privacy basics.** Sex or gender asked without evidenced need; no cookie banner or DPIA on analytics; privacy rights not communicated. Avoid: justify every item, explain why, get privacy sign-off. (DBS, Register a birth, Evaluation registry, SIA, MTD)
14. **Team and operating model gaps.** No service or interaction designer, no performance analyst, no content designer, contractor-only teams with no handover, delivery driven by contract dates, no live operating model. Avoid: staff the roles for the phase and plan handover. (Low earners, DBT, EPR packaging, Evaluation registry, Beneficial owner, DfE find info)
15. **Code not open.** Private repository, or no plan. Avoid: a public repository with a licence from beta, or an explained exception. (DBS Not met, DBT, IPO, Evaluation registry, Beneficial owner, Proof of benefit)
16. **Research shortcuts.** Personas with names and stock photos that blur whether they stand for individuals or groups; secondary users shown screens rather than usability tested; research mostly with internal or successful users. Avoid: base personas on evidence and test with all user groups. (GLU, Companies House, SIA, LITE)

## UI and front-end findings in detail

- **Design System use.** Reports praise established patterns and shared components (DVLA, DBT, SIA, Register a birth, NHS Home Test, LITE's reusable Django components, DEFRA's Defra Forms built on the Design System). They criticise misapplied patterns (HMRC export), non-core components without research (MHCLG), and failing to share changes back (Companies House). Services built on form platforms (MoJ Forms in the magistrates' court service, Defra Forms in DEFRA DSF) still had to show their own accessibility testing and content work.
- **Accessibility.** The strongest evidence is testing with real users on the real build (DVLA: screen readers, motor impairments, colour blindness, cognitive load) and an accessibility specialist inside the team (NHS Home Test). Weak evidence is a vendor's audit with 49 open issues (DEFRA DSF), proxy users, or prototype tests. Chat or dynamic content not announced to screen readers was flagged (DWP Explore work).
- **Content.** The Green reports show plain-English tools and peer review (Get Into Teaching) and visual step-by-step guides for low literacy or English as a second language (NHS Home Test). Panels want user needs in users' words (Synergy) and unsupported content removed (Register a birth).
- **Navigation.** Late-appearing navigation was missed (MHCLG), and some screens had no way out (Tax account, "Select a reason").
- **Dashboards and tables.** Untested dashboards and tables were flagged before beta (MHCLG, Tax account).
- **Prototypes.** Panels expect research prototypes on core components (MHCLG) and a clickable prototype for usability tests instead of showing screens (GLU). Retest the simplified version with the same users (NHS Home Test).

## What Green reports evidenced

- Research reaching marginalised and low-confidence users through community sessions, with insights visibly feeding changes (NHS Home Test, Get Into Teaching, DVLA).
- An accessibility auditor in the team and a review of production code at an accessibility lab (NHS Home Test), plus testing with a broad set of access needs (MoneyHelper, DVLA).
- Retesting after simplifying (NHS Home Test streamlined the ordering flow and retested the start page).
- Content practice with peer review and tools (Get Into Teaching), visual guides (NHS Home Test).
- Analytics embedded in daily work with an insights repository (MoneyHelper), GA4 plus BigQuery (Get Into Teaching).
- Joint decisions by user-centred design, delivery and policy (DESNZ PRS exemption), and a whole-problem view that consolidated duplicate portals.
- Open code (Get Into Teaching, DVLA), well-run agile (Register a birth, DWP Explore work Kanban).
- Green reports still carry advice: end-to-end testing with assistive technology users (NHS Home Test), assisted-digital take-up (DESNZ), a performance framework (DVLA).

## Internal and off-domain notes

- Internal staff services are assessed. DWP Synergy (internal HR and finance on Oracle) was reassessed at alpha. Panels asked for end-to-end accessibility testing in the configured product, usability testing of manager screens, testing in real work settings, and an explanation of design governance across departments and vendor updates.
- None of the reports read covers an off-gov.uk NotGovUK service. Do not assume assessors will treat NotGovUK components as core GOV.UK components. Be ready to show the mapping from each component to its Design System equivalent and the research behind any Unofficial component.
- Home Office reports read: Register a birth (Green, alpha), SIA licence (Amber, alpha), View or share your DBS result (Red, beta; Amber, beta reassessment), Asset Recovery IT (Amber, alpha reassessment). The Home Office findings are consistent with the rest: research with ineligible users, unhappy paths, assisted digital, and open code.

## Reports read (38)

URL prefix for every slug: `https://www.gov.uk/service-standard-reports/`

| Result | Stage | Service (slug) |
| --- | --- | --- |
| Red | Beta | ho-view-or-share-your-dbs-result-beta-assessment-report |
| Red | Beta | hmrc-self-assessment-cessation-beta |
| Red | Beta | find-information-about-products-and-services |
| Red | Live | make-an-export-declaration-online-live-assessment-report |
| Red | Alpha | assess-and-manage-your-councils-cyber-resilience-alpha-assessment-report |
| Red | Alpha | register-and-find-a-beneficial-owner-alpha-assessment-report |
| Red | Beta | evaluation-registry-beta-assessment |
| Red | Alpha | view-and-change-your-tax-account-alpha-assessment ("Tax account") |
| Red | Alpha | sign-up-to-making-tax-digital-alpha-assessment ("MTD") |
| Red | Beta | extended-producer-responsibility-packaging-beta-assessment |
| Red | Beta | licensing-for-international-trade-and-enterprise-lite-beta-assessment |
| Red | Beta | get-a-proof-of-benefit-letter-beta-assessment-report |
| Amber | Alpha reassess. | dwp-synergy-absence-and-expenses-alpha-reassessment |
| Amber | Beta | hmrc-personal-tax-account-beta-assessment-report |
| Amber | Beta | dbt-domestic-licensing-beta-assessment-report |
| Amber | Alpha reassess. | ho-asset-recovery-it-arit-alpha-reassessment-report |
| Amber | Alpha | apply-for-maintain-and-renew-an-sia-licence |
| Amber | Beta reassess. | ho-view-or-share-your-dbs-result-beta-reassessment-report |
| Amber | Beta | manage-intellectual-property |
| Amber | Beta | find-education-and-training |
| Amber | Alpha | my-defence |
| Amber | Beta | review-a-magistrates-court-decision |
| Amber | Beta | tell-companies-house-you-have-verified-someones-identity |
| Amber | Beta | manage-your-compensation-recovery-claims |
| Amber | Alpha | grants-lifecycle-utility-glu |
| Amber | Beta | dsf-improving-customer-service-previously-self-serve |
| Amber | Alpha | hmrc-trader-support-service-alpha-assessment |
| Amber | Alpha | hmrc-low-earners-pension-payment-alpha-assessment-report |
| Amber | Beta | dwp-jobs-and-careers-service-find-a-job-replacement-employers-beta |
| Amber | Beta reassess. | one-customer-view-get-a-proof-of-benefit-letter |
| Amber | Alpha | digital-waste-tracking |
| Green | Public beta | get-into-teaching |
| Green | Beta | change-my-address-and-replace-my-lost-stolen-damaged-or-destroyed-driving-licence |
| Green | Alpha | register-a-birth |
| Green | Beta | dwp-explore-work-build-a-cv-and-look-for-jobs-beta |
| Green | Beta | register-an-exemption-from-private-rented-sector-energy-standards |
| Green | Alpha | nhs-home-test-alpha-assessment |
| Green | Beta | dwp-moneyhelper-pensions-dashboard-beta-assessment-report |

Data quirks: the HMRC export report gives its date as 16 July 2025 in text and 16/07/2024 in its table. The MyDefence report has a duplicated "point 1" section, so point 6 was treated as Met. Unread leads for later: Resilience Direct alpha (Red), Adult Social Care Training Funds alpha (Not met), ETA beta (Amber, Home Office).

## Refreshing this file

Fetch https://www.gov.uk/service-standard-reports (and `?page=N`), prefer recent Red and Amber results plus Home Office ones, read at least 30, record a 14-letter M/P/N string per report, and re-tally by point with a script. Keep the sample caveat.
