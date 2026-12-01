# From user journey to UI

Use this when the user describes a journey ("people apply for X, we check Y, a caseworker approves") and expects finished screens without choosing components themselves.

**Where each decision comes from**

- **Design decisions** (shape of the service, page sequence, patterns, content, what to ask) come from the GOV.UK Design System and the GOV.UK Service Manual. Sources are linked at the end.
- **Component choice** (which NotGovUK export implements the pattern, and when to use or avoid it) comes from [catalogue.md](catalogue.md) and [classes.md](classes.md). NotGovUK is used only for that, never to decide the design.
- When a pattern has no NotGovUK component, say so, and use plain markup with the `govuk-*` classes listed in classes.md, or an installed-package component after checking its source.

## 1. Design principles as a checklist

The [Government Design Principles](https://www.gov.uk/guidance/government-design-principles) (11, updated April 2025). Test every screen against them:

| Principle | What it means for the screen |
| --- | --- |
| Start with user needs | Every question and every element traces to a user need or a legal need. Remove what doesn't. |
| Do less | Reuse an existing pattern, register or API instead of building a new input or asking again. |
| Design with data | Include analytics events for start, completion, drop-off and errors from the first build. |
| Do the hard work to make it simple | Put the complexity in the service (branching, pre-fill, early validation), not on the user. |
| Iterate, then iterate again | Build the smallest working slice, test it, change it. |
| This is for everyone | Accessible by default; plain English; works on mobile and with assistive technology. |
| Understand context | Where, on what device, in what state of mind. Staff on a desktop at speed differ from the public on a phone. |
| Build services, not websites | Design the start, the end, the emails and letters, the phone fallback, not just the pages. |
| Be consistent, not uniform | Use existing patterns and wording. Deviate only when research shows they fail. |
| Make things open | Keep the front end in an open repository where permitted. |
| Minimise environmental impact | Light pages, no needless images or scripts. |

## 2. Intake: what to establish about the journey

Infer from the description and the repo first. Ask at most one question, and only if the answer changes the design.

1. **Audience:** public or staff. Hosting domain. Phase.
2. **Goal and outcome:** what the user wants, and what exists at the end (a reference, a decision, a record).
3. **Steps in order, with branches:** including who acts at each step.
4. **Eligibility:** is there a gate, and can it be checked before the user starts?
5. **Data needed:** for each item: why it is needed, who provides it, how it is checked, how sensitive it is, whether it can be pre-filled.
6. **Frequency and speed:** one-off, occasional, or repeated many times a day (case work).
7. **Other channels:** phone, post, assisted digital, emails and letters sent by the service.
8. **Special needs:** safety-sensitive (quick exit), other languages, heavy documents upload.

## 3. Choose the service shape

| Shape | Signals | Structure |
| --- | --- | --- |
| **Linear transaction** | One-off task, set order (apply, register, report, renew) | Start page, question pages (one thing per page), check answers, confirmation |
| **Long multi-section transaction** | Many parts, gather documents, done over sessions or in any order | Task list that links to question flows, then check answers and confirmation. Only after trying to cut tasks |
| **Check if you can / find out** | Eligibility or routing answer, no data kept | Short question sequence, results page that says what the user can do and what it costs or takes |
| **Repeat-use or status** | Users come back to view, update or track | Service navigation, summary lists and tables, change flows that return to the summary |
| **Case work or dashboard (staff)** | Same tasks repeated; decisions need many facts at once | Task-oriented screens, related information on one page, tables, tabs, tags, filters. Do not force one thing per page |
| **Sensitive** | Risk if someone sees the screen (abuse, whistleblowing) | Add exit-this-page, an interruption page and a safe content page |

A journey is often a combination (a public linear transaction plus a staff case-working screen). Choose per audience.

## 4. Page sequences

Pattern pages are in [design-system-practice.md](design-system-practice.md) section 2.

**Linear transaction**
1. GOV.UK content page or start page (public, in a GOV.UK-hosted service) with the start button, what it costs, how long, what the user needs.
2. Eligibility questions first, so ineligible users stop early.
3. Question pages, one per page, ordered around the most common scenario, with branching so users skip what does not apply.
4. Check answers, before submit, with change links that return here.
5. Equality monitoring (if used) after check answers.
6. Confirmation: panel, reference, what happens next and when, contact route, feedback.
7. Emails, texts or letters that match the on-screen wording.

**Long transaction:** replace steps 2 to 3 with a task list page. Each task opens a short question flow and returns to the task list.

**Repeat-use:** a home page with service navigation, then list or table, then detail page (summary list), then a change flow, then back to the detail.

**Always include:** page not found, there is a problem with the service, service unavailable, a session timeout page if sessions expire, a cookies page if cookies are set, an accessibility statement, a phase banner when in alpha or beta on service.gov.uk, and the alternative contact route.

## 5. Need to pattern to component

"Component" is the NotGovUK export. "Use when / avoid" paraphrases [catalogue.md](catalogue.md). Check the installed package for props.

| User needs to... | Pattern or rule | NotGovUK component | Use when / avoid |
| --- | --- | --- | --- |
| Choose one option | Closed question, allow "I do not know" where valid | `Radios` | One choice only. Avoid if more than one can apply. Do not pre-select |
| Choose several | | `Checkboxes` | Several allowed. Avoid if only one is possible |
| Choose from a long list | Narrow with questions first | `Select` | Last resort in public services. Not for multiple choice |
| Enter a short answer | Label, hint, `autocomplete`, spellcheck off for names and references | `TextInput` | Single line. Avoid for longer answers |
| Enter a longer answer | Break open questions into closed ones where you can | `Textarea` | Longer than one line. Open questions are hard, so simplify |
| Enter a date they know | Date pattern, split fields | `DateInput` | Memorable or look-up dates. Avoid if users are unlikely to know the exact date |
| Upload a file | Say accepted types and size | `FileUpload` | Only if critical to the service |
| Give an address | Address pattern: lookup with manual fallback | none (compose `TextInput`s in a `Fieldset`, or a lookup) | |
| Give a name, email, phone, NI number | Name, email, phone, NI number patterns | `TextInput` with correct `autocomplete` | Ask only if needed, and say why |
| Group related inputs | | `Fieldset` | Related inputs, such as an address |
| Review before sending | Check answers | `SummaryList` (`SummaryCard` for repeated items) | Key and value facts. Avoid for tabular data |
| Show the outcome | Confirmation page | `Panel` | End of a transaction only. Never in body content |
| Pause for something they must see | Interruption page | `Panel` with a required `Button` | Sparingly, before irreversible or risky steps |
| Warn of consequences | | `WarningText` | Legal consequences of action or inaction |
| Add supporting content | | `InsetText` | Not for critical information. Use sparingly |
| Offer optional detail | Help text rules | `Details` | Information only some users need. Avoid for what most need |
| Show status | | `Tag` | Something can have several statuses. Not interactive |
| Show tasks and their progress | Complete multiple tasks | `TaskList` (with `Tag`) | Long, complex services where users choose order. Simplify first |
| Compare rows and columns | | `Table` | Comparing data. Never for layout |
| Switch between related sections | | `Tabs` | Short related sections. Not page navigation or large sections |
| Move through a long list | | `Pagination` | Only if it helps performance or usability |
| Go back | | `BackLink` | On question pages. Never with `Breadcrumbs` |
| Understand where they are | | `Breadcrumbs` | Multi-level structure. Not a flat site or a linear journey |
| Move around a multi-task service | Navigate a service | `ServiceNavigation` | Not in a linear transaction |
| Start | Start using a service | `StartButton` | One per service start. Name the action |
| Continue, save, send | One primary button | `Button` (`classModifiers="secondary"` for secondary) | One primary per page. Label names the action |
| Recover from errors | Validation | `ErrorSummary` plus `ErrorMessage` | Always both. Not for eligibility or permission problems |
| Tell about alpha or beta | | `PhaseBanner` | Required on service.gov.uk in development |
| Ask about cookies | Cookies page | `CookieBanner` (experimental) | If the service sets non-essential cookies |
| Tell them something unrelated to the task | | `NotificationBanner` (experimental) | Sparingly, never for validation errors |
| Skip to content | | `SkipLink` | Every page |
| Search | | `SearchBox` (unofficial) | Case-working or content search, with justification |

**No NotGovUK component in the v0.19.5 snapshot:** accordion, character count, password input, exit this page, feedback, language navigation. Check the installed package first. The NotGovUK stylesheet also has no styles for the first four, so the `govuk-*` markup alone will look unstyled. Take the Sass and script from `govuk-frontend` (a dependency of NotGovUK) and note the deviation. [`templates/SensitiveService.tsx`](../templates/SensitiveService.tsx) shows the pattern for Exit this page. `Checkboxes` accepts an `exclusive` option flag but ignores it.

## 6. Rules to apply on every page

From the [Service Manual](https://www.gov.uk/service-manual/design) and [Design System](https://design-system.service.gov.uk/).

**Structure** ([Structuring forms](https://www.gov.uk/service-manual/design/form-structure))
- Write down why each question is asked and justify it. Ask only what you can justify.
- Eligibility first. Order the rest around the common scenario. Use branching.
- One thing per page. Merge pages only when research supports it.
- Split a date into day, month and year. Use one field only when the question needs one.
- Choose question or statement page titles and be consistent.

**Questions** ([Designing good questions](https://www.gov.uk/service-manual/design/designing-good-questions))
- Prefer closed questions. Break complex ones into simple ones.
- Allow "I do not know" when valid. Reverse yes/no questions so the user is not led to an assumed answer. Separate options of a different kind with "or".
- Accept varied formats (spaces, case). Write specific error messages that say how to fix it.

**Help text** ([Help text](https://www.gov.uk/service-manual/design/help-text))
- Add it only when research shows it is needed (jargon, format, where to find it, use of data, consequences).
- Hint for what most users need, beside the field. Details for what only some need. Keep it to about three lines. If you need it to explain the interface, simplify the interface.

**Personal information** ([Collecting personal information](https://www.gov.uk/service-manual/design/collecting-personal-information-from-users))
- Remove questions you do not need. Say in plain language what you collect and why, in the flow, not only in a privacy notice.
- Make consent its own question, never pre-ticked, and let users who refuse still use the service.
- Keep personal data out of page titles, `h1`s and analytics. Link a service-specific privacy notice from the footer.
- Sensitive categories (children, ethnicity, health, genetics, biometrics) need specialist advice first.

**Writing** ([Writing for user interfaces](https://www.gov.uk/service-manual/design/writing-for-user-interfaces))
- Short action labels ("Apply", "Continue"). Never refer to controls by colour, size or position.
- Sentence case. One main heading per page. Descriptive links. No "please", no humour, no apology in validation messages. "Sorry" only for serious system failures, with a next step.
- Important words first. Short sentences. Spell out acronyms. Do not explain the interface; fix it.

**Patterns** ([Using, adapting and creating patterns](https://www.gov.uk/service-manual/design/using-adapting-and-creating-patterns))
- Use an existing pattern. Adapt the closest one only when research shows none fits. Create a new one only if adapting will not work. Record what you changed and why, and send findings to the Design System.

## 7. Staff-facing (internal) services

From [Services for government users](https://www.gov.uk/service-manual/design/services-for-government-users).

- Staff are users. The same expectations on user need, security, accessibility, testing with disabled users and ease of change apply. Check whether the service needs an assessment.
- Public GOV.UK look and feel is not required. Do not use the crown logo unless on a service.gov.uk domain. The Service Manual says to use Helvetica or Arial stacks, not New Transport. `GenericHeader` and `NotGovUKPage` are for this case (note `NotGovUKPage` Sass sets Roboto with an Arial fallback and does not install Roboto, per source-guide.md).
- Assisted digital is not required for staff who use the service for work.
- Use web standards, not browser-specific features.
- Study the task and working conditions first. Support fast repetition and switching between tasks. Show all the information needed for a decision in one place.
- **One thing per page does not apply to every page.** Use it where it fits (forms, decisions), and use dense tables, tabs and summary lists for case-working views.
- Do not copy an existing process as a "need". Check it is necessary.
- Test with real users doing real tasks, with realistic data, including people who work alone and in teams.
- Deviate from guidance only where research supports it.

## 8. States and content that make a journey complete

For every screen list, before building: loading, empty, error (field level and page level), success, unauthorised, session timeout, and the case where a user arrives from a bookmark or after the service has changed. For every submitted item say what the user will see, what they will receive and when.

## 9. Output: the UI spec

Before writing code, produce a short spec the user can approve or correct. One row per page.

```markdown
| # | Page | Purpose | Pattern | Components | Key content and rules | Failure states |
| 1 | Start | Explain and start | Start using a service | StartButton, InsetText? | Cost, time, documents needed | n/a |
```

Then implement the screens in the target repo using the real exports, and run the self-assessment in [self-assessment.md](self-assessment.md).

### Worked example A: public, linear

*"People apply for a temporary event licence. We check the date and premises, take payment, and a council officer approves."*

- Shape: linear transaction, then a staff case-working view (see B). Hosted on `[service].service.gov.uk`, so `Header` with `GovUKPage`, GDS Transport, `PhaseBanner` while in beta.
- Pages: start, eligibility (premises type, event size) with `Radios`, event date with `DateInput`, premises address (address pattern), contact details (`TextInput` with `autocomplete`), upload of plan only if the council needs it (`FileUpload`), check answers (`SummaryList`), payment (payment pattern, do not build your own), confirmation (`Panel`, reference, what happens next, contact).
- Rules triggered: eligibility first, one question per page, "I do not know" on date if valid, personal data out of titles, equality questions after check answers if used.
- Failure pages: not found, problem with the service, unavailable, session timeout.
- Evidence to keep for assessors: why each question is asked, research on the start page length, accessibility audit, analytics for starts, completions and drop-off.

### Worked example B: internal case-working

*"A caseworker reviews applications, requests more information and decides."*

- Shape: case-work dashboard. Off-domain or internal, so `GenericHeader` (department colour) with `NotGovUKPage`, `ServiceNavigation` for Cases and Search.
- Pages: case list (`Table` with `Tag` status, `Pagination`, filter inputs), case detail (`SummaryList` or `SummaryCard` groups, `Tabs` for documents, history and notes only if short and related), decision (`Radios`, `Textarea`, `Button`), confirmation of decision (`NotificationBanner` or a `Panel` page if the task ends there, depending on whether the user stays in the queue).
- Rules triggered: all facts needed for a decision on one page, fast return to the list, no forced one-thing-per-page, accessible and tested with staff who use assistive technology, realistic data in testing.
- No assisted digital needed for staff, but phone or support routes for fault reporting are expected.

## 10. Precedence when sources differ

- The current Design System and Service Manual beat older material. The 2015 GDS blog on [one thing per page](https://designnotes.blog.gov.uk/2015/07/03/one-thing-per-page/) suggests "Question 3 of 5" style progress. The current question pages pattern says to simplify first and show only the current position, so prefer the pattern.
- The Service Manual says every input needs a label (visually hidden if necessary). The Design System prefers the label or legend inside the `h1` so a screen reader does not hear the question twice. Prefer the `h1` approach for single-question pages.
- NotGovUK's catalogue wording sometimes lags the Design System (the NotGovUK `Notification banner` page repeats cookie-banner text in its purpose line). When they differ, follow the Design System for the rule and NotGovUK for the export name.

## Sources

- [Government Design Principles](https://www.gov.uk/guidance/government-design-principles)
- [Service Manual: Design](https://www.gov.uk/service-manual/design), [Structuring forms](https://www.gov.uk/service-manual/design/form-structure), [Designing good questions](https://www.gov.uk/service-manual/design/designing-good-questions), [Help text](https://www.gov.uk/service-manual/design/help-text), [Collecting personal information](https://www.gov.uk/service-manual/design/collecting-personal-information-from-users), [Writing for user interfaces](https://www.gov.uk/service-manual/design/writing-for-user-interfaces), [Services for government users](https://www.gov.uk/service-manual/design/services-for-government-users), [Using, adapting and creating patterns](https://www.gov.uk/service-manual/design/using-adapting-and-creating-patterns)
- [GOV.UK Design System](https://design-system.service.gov.uk/) patterns and components (see design-system-practice.md)
- [GDS design notes: one thing per page](https://designnotes.blog.gov.uk/2015/07/03/one-thing-per-page/)
- NotGovUK component pages (see catalogue.md)

Service Manual pages were read on 2026-11-30. A few pages state gaps (for example the form structure page does not cover grouping or check answers, and the writing page does not cover telling users what will happen). Those gaps are filled from Design System patterns, not from the Service Manual.
