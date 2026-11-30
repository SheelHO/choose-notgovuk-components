# Performance data kit (Service Standard point 10)

Point 10 is "define what success looks like and publish performance data". In the 38-report sample it was a problem in about half the reports (18 of 38), mostly because there was no KPI framework, no baseline, or no published data. This file gives the framework, the four mandatory KPIs, a privacy-safe event plan and a plan template. Pages were read on 2026-11-30 from the GOV.UK Service Manual (see Sources).

Scope: the four KPIs are for transactional services. Non-transactional services (information sites, calculators) need not publish them, but should still measure task completion (see self-assessment.md Step 0).

## 1. Build the framework first (11 steps)

From [How to set performance metrics for your service](https://www.gov.uk/service-manual/measuring-success/how-to-set-performance-metrics-for-your-service):

1. Anchor metrics in purpose: one line on why the service exists, from user needs and policy outcomes.
2. Set a few benefits that support the purpose and come from user needs.
3. Write a hypothesis for each planned change: expected benefit and the reasoning.
4. Turn hypotheses into measurable items and be clear what each means. Pick 3 or 4 KPIs.
5. Use several data sources: analytics, user feedback, call centre data, costs. Do not rely only on digital analytics.
6. Set a baseline across all channels. For a new service use the legacy process.
7. Measure continuously, so you see trends and seasonality, not snapshots.
8. Add context: segment by device and new or returning users, compare with similar services.
9. Set targets: the value you expect at specific future dates if the improvements work.
10. Share findings in the right format: dashboards for decisions, alerts for events, reports for scheduled summaries.
11. Review and iterate: what happened, why, what next. Update metrics as the service changes and combine them with research.

Involve a performance analyst from discovery and keep them in the team.

## 2. The four mandatory KPIs

From [Data you must publish](https://www.gov.uk/service-manual/measuring-success/data-you-must-publish) and the per-KPI pages.

| KPI | How to calculate | Rules that catch teams out | Measure from |
| --- | --- | --- | --- |
| **Completion rate** | Completed digital transactions divided by all digital transactions started, as a percentage | Failed and abandoned starts stay in the denominator. Include assisted digital. Exclude internal users, testers and bots. Start counts when the user continues from the start page (block deep links that skip it); users who leave at an eligibility check do not count as starts. A rejected application still counts as completed. Give every step a unique URL, list every end page, and link save-and-return sessions so they are not split into a false start and a false completion. Measure assisted digital separately (successful assisted divided by all assisted). | Define in alpha. Measure from public beta. Monthly. |
| **User satisfaction** | Feedback scores from the end of the service, reported as a percentage plus the five counts (very dissatisfied to very satisfied) | The Service Manual gives no formula, so agree the method with your analysts and write it down. Include an open question on how to improve. Collect at every end point (including a decision arriving later), from users who drop out (record the step they left at), and from assisted digital users by phone or post. Put an in-service feedback link in the footer and the phase banner. Do not rely only on online surveys: add helpdesk and social channels. | Alpha prototype surveys. Beta onward. Monthly. |
| **Cost per transaction** | Full cost of delivering the service across every channel, including assisted digital, divided by completed transactions | Include staff, premises, IT, postage, print, phones, shared overheads, subcontractors, assisted digital. Exclude enforcement and capitalisable start-up costs. Apportion shared costs by FTE or call time. Measure all channels, not just digital, or you hide the saving from channel shift. | Baseline in discovery and alpha. From public beta, every 3 months (cumulative at 3, 6, 9, 12 months, then rolling 12 months). A new service has nothing to report until the end of the first quarter of public beta. |
| **Digital take-up** | Completed digital transactions divided by completed transactions from all channels in the same period, as a percentage | Include assisted digital in the numerator. Use the same period for both. Keep a channel shift plan and review it every 6 to 12 months. Do not treat the target as fixed. | Baseline in alpha if an existing service exists. Measure from public beta. Monthly. |

## 3. What to publish and where

- Publish the four KPIs and, ideally, your other KPIs.
- Fields: transactions, cost, cost per transaction, digital take-up, completion rate, the five satisfaction counts, user satisfaction percent.
- Publish on data.gov.uk under "Digital service performance", or on your own hosting. Do not link to the performance data from the service itself.
- Use open machine-readable formats (CSV or JSON), one data set, as few files as possible, one file per release.
- Publish at least monthly. Cost per transaction follows the quarterly schedule above.
- The Performance Platform closed in March 2021, so it is no longer a place to publish.
- The page sets no threshold for which services must publish. Confirm with the department's assessment team.

## 4. Analytics event plan (UI side)

Instrument the journey so the KPIs can be computed. One row per page in the UI spec gives one row here. Use page URLs and a small set of events, not free text.

| Event | When it fires | Why (KPI or insight) |
| --- | --- | --- |
| `journey_start` | User continues from the start page | Completion rate denominator |
| `step_view` (step id) | Each question page loads | Drop-off by step |
| `validation_error` (step id, field id, error code) | Error summary shown | Where users get stuck. Use codes, never the typed value |
| `journey_complete` (end page id) | Confirmation or other defined end page loads | Completion rate numerator |
| `journey_exit_ineligible` | Eligibility result says no | Excluded from starts |
| `feedback_submit` (score) | Feedback form sent | User satisfaction |
| `channel` (digital, assisted, phone, paper) | Set on the server for each completed transaction | Digital take-up |
| `save_and_return` (resume, expiry) | Saved or resumed | Avoid false starts |

Rules:

- Unique URL per step and per end page. Block direct entry past the start page.
- Do not send personal data, free text, or anything that identifies a person into analytics. Do not put it in URLs or page titles either.
- Analytics cookies need consent before they are set. Default the cookies page to "No" on a first visit (see content-packs.md section 1). Count only consenting users, say so, and use server-side counts (completed transactions, channel, cost) for the figures that must be complete.
- Exclude internal, test and bot traffic in the tool.
- Server-side records are the source of truth for completions and channel. Client analytics shows behaviour and drop-off.
- Keep a data dictionary so a new analyst can reproduce each KPI.

## 5. What assessors expect by phase

- **Discovery:** baselines from the legacy or offline service. Initial take-up and assisted digital targets. Performance analyst involved.
- **Alpha:** KPIs defined, journeys and end pages specified, measurement plan, baseline cost per transaction across channels.
- **Private beta:** analytics working, feedback page in place, early completion and drop-off data, analysis driving changes.
- **Public beta and live:** four KPIs measured and published, targets, dashboard or report reviewed on a cadence, evidence that data changed what the team did.

## 6. Analytics plan template

Copy and fill in. Keep it with the repo (for example `docs/performance-plan.md`).

```markdown
# Performance plan: <service>, <phase>, <date>

## Purpose (one line)
<why the service exists, from user needs and policy outcome>

## Benefits
1. <benefit tied to a user need>

## Hypotheses
| Change | Expected benefit | Reasoning | Metric that will show it |
| --- | --- | --- | --- |

## KPIs
| KPI | Definition and calculation | Data source | Baseline (date, source) | Target (value, date) | Owner |
| --- | --- | --- | --- | --- | --- |
| Completion rate | | | | | |
| User satisfaction | | | | | |
| Cost per transaction | | | | | |
| Digital take-up | | | | | |
| <service-specific KPI> | | | | | |

## Journey definition
- Start page and what counts as a start:
- End pages (all of them):
- Eligibility exits (not counted as starts):
- Save and return handling:
- Assisted digital route and how it is measured:

## Events and data dictionary
| Event | Fires when | Fields (no personal data) | Used for |
| --- | --- | --- | --- |

## Consent and privacy
- Cookies set by analytics and their category:
- Consent handling and what is counted when a user declines:
- Data retention and who has access:

## Publishing
- Where, format, frequency (at least monthly):
- Owner:

## Review cadence
- Dashboard review:
- Report to governance:
- Last review and what changed because of it:
```

## Self-check for point 10

- A written KPI framework exists and ties each KPI to a user need.
- Baselines exist and say where they came from.
- All end pages are defined and instrumented, and assisted digital is counted.
- Cost per transaction includes all channels.
- Publication route and monthly cadence are agreed.
- At least one change the team made because of the data can be shown.

## Sources

- [How to set performance metrics for your service](https://www.gov.uk/service-manual/measuring-success/how-to-set-performance-metrics-for-your-service)
- [Data you must publish](https://www.gov.uk/service-manual/measuring-success/data-you-must-publish)
- [Measuring completion rate](https://www.gov.uk/service-manual/measurement/completion-rate)
- [Measuring user satisfaction](https://www.gov.uk/service-manual/measurement/user-satisfaction)
- [Measuring cost per transaction](https://www.gov.uk/service-manual/measurement/cost-per-transaction)
- [Measuring digital take-up](https://www.gov.uk/service-manual/measuring-success/measuring-digital-take-up)
- [Measuring the success of your service](https://www.gov.uk/service-manual/measuring-success/measuring-the-success-of-your-service)

The page that names the "4 key performance indicators" directly was not reachable in this session. The four KPIs here come from the Data you must publish page, which lists them.
