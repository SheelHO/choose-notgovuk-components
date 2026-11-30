# GOV.UK Design System: practice guide (paraphrased)

Base: https://design-system.service.gov.uk — researched 30 Nov 2026. Homepage says GOV.UK Frontend **v6.6.0** (15 Oct 2026) is current.
Evidence note: every rule below was seen on the cited page. Gaps are flagged "(not seen)". Not fetched: breadcrumbs, pagination, textarea, password-input, phase-banner, skip-link, fieldset, cookie-banner, footer, section-break, font-override pages, create-a-username, confirm-an-email-address.

## 1. Styles
URLs: /styles/layout, /styles/headings, /styles/type-scale, /styles/paragraphs, /styles/lists, /styles/links, /styles/colour, /styles/spacing, /styles/page-template, /styles/images, /get-started/new-type-scale
(Pages need no trailing slash for /styles/layout and /styles/headings in this environment; sitemap: /sitemap/.)

**Layout**
- Mobile-first: single column on small screens, adapt upward. Design to screen size, not device.
- Wrap in `govuk-width-container` (default max 1020px; adds no vertical spacing). Breadcrumbs, back link and phase banner sit inside it, under the header.
- `govuk-main-wrapper` on `<main>` gives responsive vertical padding. If there is no breadcrumb or back link, add `govuk-main-wrapper--auto-spacing` or `--l`.
- Grid: `govuk-grid-row` > `govuk-grid-column-{full|one-half|one-third|two-thirds|one-quarter|three-quarters}`. Main content goes in a two-thirds column even with no sidebar (readable line length, about 75 characters or fewer). Grids nest. `-from-desktop` variants set widths only from the desktop breakpoint.
- Overrides: `govuk-!-width-*` (for inputs), `govuk-!-display-*` (including `none-print`), `govuk-visually-hidden` and `govuk-visually-hidden-focusable`.

**Page template** (/styles/page-template)
- Order: head (metadata, CSS, icons), skip link, header, width container with `<main>`, footer, scripts at the end of body.
- An inline script adds the JS-enabled class. Initialise GOV.UK Frontend JS.
- `<html lang>` defaults to English. Use `htmlLang`, `pageTitleLang` or `mainLang` when parts of the page are in another language.
- Setting `serviceName` adds service navigation. There is no beta banner by default; add the Phase banner yourself.
- Footer carries the OGL and crown copyright.

**Typography**
- Semantics and style are separate. Use real `h1`, `h2`, `h3` and apply a size class. Default pairing: h1 = `govuk-heading-l`, h2 = `-m`, h3 = `-s`. Long-form pages step up one size (h1 = `-xl`). Keep the same style per level across the service. Sentence case for all headings.
- Captions (`govuk-caption-xl|l|m`) go above the heading to show the wider section, or nest inside the h1 if part of the heading.
- Body: `govuk-body` (19px), `govuk-body-l` (lead; one per page, only if needed), `govuk-body-s` (16px; sparingly).
- v6 scale, large screens: xl 48/50, l 36/40, m and body-l 24/30, s and body 19/25, small 16/20. Small screens: xl 32/35, l 27/30, m and body-l 21/25. Use rem or em so text scales on zoom.
- Lists: a bullet list needs an intro sentence ending in a colon, items start lowercase with no end full stop. Numbered lists only where order matters, with each item a full sentence.
- Links: descriptive text that makes sense out of context. Name the organisation for external links, with no "external site" label. Avoid new tabs; if you must, put "opens in new tab" in the link text. Keep the full stop outside the link. The visited state is on by default; opt out with `govuk-link--no-visited-state` only where it is not useful.
- /styles/headings does not itself state "one h1 per page"; examples use one. The question-pages guidance does make the h1 the question.

**Colour** (/styles/colour)
- Use the GOV.UK palette. Reference functional colours by name (`govuk-functional-colour`), not hex, so refreshes flow through. Use each functional colour only for its purpose (for example, focus colour only for focus). `govuk-colour` gives the wider palette for illustrations and custom parts.
- Text and interactive elements must meet WCAG 2.2 1.4.3 Contrast (Minimum), level AA.
- "Don't rely on colour alone" is not stated on the colour page. It is stated on Tag ("don't rely on colour alone") and Notification banner (the "Success" heading exists so colour isn't the only signal).

**Spacing** (/styles/spacing)
- Two scales. Responsive: units 0-3 fixed, larger units grow above 640px (`govuk-responsive-margin|padding`). Static: fixed at the large-screen value (`govuk-spacing()`).
- Override classes: `govuk-!-margin-*` and `govuk-!-padding-*` are responsive. `govuk-!-static-*` are fixed. Unit 0 removes spacing.

**Images** (/styles/images)
- Use images only when users need them. Photos for real views (such as a document preview). Simple flat illustrations for complex or physical things. Avoid people, or show a range.
- Avoid text inside images. If unavoidable, use HTML or SVG text and check contrast at all zoom levels. For charts, provide the data as text.
- Every image needs `alt`. Use `alt=""` for decorative images, ones that repeat adjacent text, or ones in links that need no extra meaning. Good alt text is specific, concise, two sentences at most. Don't start with "Image of", don't add photographer credits, don't repeat page text.
- Avoid icons. If used, pair with a visible text label and give one meaning each.

## 2. Patterns
URLs: /patterns/ plus the slugs below.

**Pages**
| Pattern | Use when |
|---|---|
| question-pages | Asking for information: one question per page |
| confirmation-pages | A transaction is finished |
| cookies-page | Your service sets cookies (needed before public beta) |
| interruption-pages | Pausing the journey for something users must see |
| page-not-found-pages | A URL does not exist |
| service-unavailable-pages | You have deliberately closed the service, temporarily or permanently |
| problem-with-the-service-pages | An unexpected error occurs |
| step-by-step-navigation | Prototyping a multi-guide GOV.UK journey (GDS builds live ones) |

**Help users to...**
| Pattern | Use when |
|---|---|
| check-a-service-is-suitable | Eligibility is complex and can't be explained on the start page |
| check-answers | Before submission, so users can review and change answers |
| complete-multiple-tasks | A long transaction with several tasks, done over sessions or in any order |
| confirm-a-phone-number | Sending a 5-digit security code by text |
| confirm-an-email-address | Verifying access to an email address (not fetched) |
| contact-a-department-or-service-team | Showing contact routes |
| create-a-username | Account usernames (not fetched) |
| create-accounts | Users need regular access to or updates of their data |
| exit-a-page-quickly | Sensitive services (abuse, stalking, whistleblowing) |
| navigate-a-service | Repeat-use services with several unordered tasks |
| validation (Recover from validation errors) | Handling form errors |
| start-using-a-service | The start of a service |

**Ask users for...**: addresses, bank-details, dates, email-addresses, equality-information, names, national-insurance-numbers, passwords, payment-card-details, phone-numbers. Each is "use when you need that data".

There is no "make a decision" pattern and no "help users to sign in" pattern on the current list. Sign-in and account guidance sits in create-accounts and passwords.

**Key rules, most important patterns**
- **Question pages** (/patterns/question-pages): one thing per page. The label or legend is the h1 so screen readers hear it once. Ask only what you need, and mark optional fields "(optional)", never with asterisks. Back link at top, heading, left-aligned "Continue" button. Never ask the same question twice; prefill. Back returns to the previous page in its last state (except one-off actions such as payments). Unique, specific headings, with a caption for section context. Hint: one short sentence, no full stop, no links. Allow "I do not know" where valid. Progress indicators: simplify first, show only current position. Avoid range sliders.
- **Check answers** (/patterns/check-answers): one page before confirmation. The title says what to do, and says submission isn't final yet. Group in sections. Change links have visually hidden context text. Pre-fill when editing, then return to this page. Skipped optional questions show "Not provided". The submit button names the action. Summary cards for repeated items. Two-thirds width for short answers, full width for long.
- **Confirmation pages** (/patterns/confirmation-pages): panel outcome, reference number, what happens next and when, contact details, likely next steps, feedback link, a way to save a record. The panel stays non-interactive. Plan for bookmarked visits.
- **Validation** (/patterns/validation, /components/error-summary, /components/error-message):
  - Show an error summary at the top with focus moved to it (Frontend JS does this). The heading is "There is a problem". Each item links to the first field or option in error. Put "Error: " at the start of the page `<title>`. Show a summary even for a single error. Also show an inline message beside each field.
  - Redisplay the form with the user's input kept.
  - Validate on submit, not on blur or while typing (live checks only if research supports them, e.g. character count). Always validate on the server.
  - Wording: say what went wrong and how to fix it, in plain, positive English. Empty fields get an instruction ("Enter your home address"). Wrong entries get a description ("Last name must be 50 characters or fewer"). Reuse the question's words. Make the inline and summary text identical. Don't repeat an example already in the hint.
  - Avoid "valid", "invalid", "please", "sorry", "oops", "you forgot", "illegal", "forbidden", jargon, and vague messages ("An error occurred", "Select an option", "This field is required").
  - Radios: yes/no questions use "Select yes if..."; two non-yes/no options use "Select if..."; three or more use "Select...".
  - Dates: missing = "Enter your date of birth"; incomplete = "must include a month"; impossible = "must be a real date"; rules = "must be in the past" and similar.
  - File upload: name the accepted types, max size, empty file, virus, password-protected, too many files.
- **Start using a service** (/patterns/start-using-a-service): public services start on a GOV.UK content page. Start button named for the action, implemented as a link styled as a button. Say cost, time, other ways to access, and what documents are needed. Don't put complex eligibility on the page; check it inside the service. Include sign-in or resume options where relevant.
- **Task list / complete multiple tasks** (/patterns/complete-multiple-tasks, /components/task-list): only for long, multi-session transactions, after trying to cut tasks. Verb-led task names, any order, a status on every task. Start with Completed and Incomplete, and add Not yet started or In progress only if research supports it. Completed is plain text, red is for errors only, blocked tasks are grey and unlinked. Statuses are short, sentence-case adjectives. Avoid error statuses; use inline errors. Ask "Have you completed this section?" at the end of a task where completion is a judgment call. Always allow editing.
- **Addresses** (/patterns/addresses): lookup for UK addresses (UPRN-based, single source such as OS Places) with a manual fallback. Accept postcodes in any case or spacing. Multiple inputs only when you know the countries. Textarea (`autocomplete=street-address`) for varied formats. Add autocomplete attributes (WCAG 1.3.5). Specific errors.
- **Names** (/patterns/names): ask only if needed. One "Full name" field handles the most names. Otherwise "First name" / "Last name" (international: "Given names" / "Family name"). Accept any characters. `autocomplete` = `name`, `given-name`, `family-name`. `spellcheck=false`. Avoid asking for titles. Let users change their name.
- **Dates** (/patterns/dates, /components/date-input): memorable dates use Date input. Document dates mirror the document layout. Allow partial dates. Calendar pickers only with a text input as well. Example dates use day 13 or higher and month 9 or lower, e.g. 27 3 2007. Date input: don't auto-move focus; Day/Month/Year labels; accept month names; `bday-*` autocomplete for DOB; not for dates users won't know.
- **Email** (/patterns/email-addresses): explain the purpose. Allow 254 characters. `type=email`, spellcheck off, `autocomplete=email`. Allow paste. Warn on likely provider typos but let them continue. Verify ownership only if essential.
- **Phone numbers** (/patterns/phone-numbers): ask only if necessary and offer alternative contact routes. Accept any common format. `autocomplete=tel`. Say what type (UK, mobile) you need. Use Ofcom's reserved example numbers. Explain why. Don't mask or reformat. Avoid tel links where calls aren't possible.
- **Passwords** (/patterns/passwords): minimum 8 characters, no maximum, block common passwords, allow paste, no forced periodic changes. Don't say which of username or password was wrong. Allow roughly 5-10 attempts. Send time-limited reset links. Never email passwords. No security questions. Prefer a second factor over extra rules.
- **Bank details** (/patterns/bank-details): only for paying users, inside the service. One sort-code field (six digits), account number 6-8 digits, optional building society roll number. Don't ask "do you have a bank or building society account". International uses BIC/SWIFT and IBAN. Untested with users.
- **Equality information** (/patterns/equality-information): monitoring only. Explain that it's optional and why. Place after check answers and before confirmation. Special category data, so get privacy sign-off. Use harmonised GSS categories. Always include free text and "prefer not to say". Accept partial answers.
- **National Insurance numbers**: label in full, display in spaced pairs, accept up to 13 characters, strip junk, example QQ 12 34 56 C, spellcheck off, never use for identity verification.
- **Payment card details**: check GOV.UK Pay first. One page laid out like the card. Detect card type. Say "security code", not "CVV".
- **Exit a page quickly** (/patterns/exit-a-page-quickly, /components/exit-this-page): for sensitive services. Add the Exit this page component, plus an interruption page before the first use explaining it and that history isn't erased. Provide a safety content page. Only partial protection.
- **Page not found**: title with service name, a heading saying the page couldn't be found, brief plain wording, no blame, optional contact details. Avoid "404", jokes, breadcrumbs, red warning text. Keep links working.
- **There is a problem with the service**: same page for every unexpected error. Say to try again later. Say what happened to entered answers. Contact route, alternative service. No "technical difficulties", error codes or red text. Use only briefly; for long outages switch to service unavailable.
- **Service unavailable**: deliberate closure. Say when it returns (or what replaced it), what happened to partial answers, contact route. Avoid "maintenance" or "improvements" as explanations. Keep a generic fallback.
- **Confirm a phone number** (/patterns/confirm-a-phone-number): 5-digit SMS code after password. 15-minute expiry, still reject codes over 2 hours old as incorrect. Accept spaces and hyphens. Specific input errors. At sign-up allow fixing the number; at sign-in don't reveal it. Plan for a lost phone. Throttle (e.g. delay after 10 wrong tries).
- **Cookies page** (/patterns/cookies-page): service-specific, in place before public beta. List each cookie with name, purpose, expiry, third party. Essential cookies need no consent. Others need consent, default "no", saved preferences shown for returning users. Success notification after saving. No-JS fallback. Link from footer and banner. Re-consent for new non-essential types.
- **Step by step navigation** (/patterns/step-by-step-navigation): prototype only, not in govuk-frontend. For journeys across GOV.UK guidance, not inside a transactional service (use Complete multiple tasks there). "and" for parallel steps, "or" for alternatives. Show costs after the link.
- **Check a service is suitable**: a short series of simple questions then a results page saying whether the user is eligible, and what it costs or takes. If ineligible, say why and what to do. Don't re-ask what the service will ask again.
- **Create accounts** (/patterns/create-accounts): only if users need to return to their data. For one-off status checks use a reference plus name or email. Let users do as much as possible before asking for an account. Say "Create an account" (not "Register" or "Sign up"). Keep the screen focused. No re-entered data. No CAPTCHAs. Don't use NI numbers to verify identity. Make sign-in and create-account clearly distinct.
- **Contact a department** (/patterns/contact-a-department-or-service-team): put contact where users may need help, in a consistent channel order, social media last. Give charges, opening hours, expected waiting times. Use Inset text for emphasis. Use Details only when there is a lot of contact information that matters less than the page.
- **Navigate a service** (/patterns/navigate-a-service): add navigation only for repeat-use, multi-task, unordered services. Linear journeys use a task list instead. Header holds only the logo and GOV.UK-wide tools. Service name and links go in Service navigation, top-level only. No GOV.UK topic links. Breadcrumbs sit just before main so the skip link bypasses them.
- **Interruption pages** (/patterns/interruption-pages): use sparingly, e.g. before likely-mistake or irreversible actions. All key content is in the panel with a required continue button, a back link, no other components in the panel.

## 3. Components
URLs: /components/{slug}. Complete list (37): accordion, back-link, breadcrumbs, button, character-count, checkboxes, cookie-banner, date-input, details, error-message, error-summary, exit-this-page, feedback (trial), fieldset, file-upload, generic-header, footer, header, inset-text, language-navigation (trial), notification-banner, pagination, panel, password-input, phase-banner, radios, select, service-navigation, skip-link, summary-list, table, tabs, tag, task-list, text-input, textarea, warning-text.

**Groups**
- Page structure: header, generic-header, footer, skip-link, phase-banner, cookie-banner, back-link, breadcrumbs, service-navigation, pagination, language-navigation, feedback.
- Navigation: back-link, breadcrumbs, pagination, service-navigation, skip-link, exit-this-page.
- Form inputs: text-input, textarea, character-count, date-input, password-input, radios, checkboxes, select, file-upload, fieldset, button.
- Content: accordion, details, inset-text, summary-list, table, tabs, tag, task-list.
- Feedback and status: error-message, error-summary, notification-banner, panel, warning-text, tag, phase-banner, feedback.

**When NOT to use (most misused)**
- **Select**: last resort. Not for long lists (narrow with questions or use radios) or multiple choice (use checkboxes). Don't pre-select for questions.
- **Radios vs checkboxes**: radios when exactly one answer; checkboxes if more than one is possible. Neither pre-selected. Alphabetical default order. Radios can't be cleared once picked, so add "None of the above" / "I do not know" where valid. Inline radios only for two short options. Conditional reveal only for a simple single question. Known WCAG 4.1.2 issue with reveals. Checkboxes "none" option: last, after an "or" divider, exclusive behaviour.
- **Details**: don't hide what most users need. Use for one or two short less-important pieces; for more sections consider tabs or accordion.
- **Inset text**: not for critical information (users may miss it; use Warning text). Use sparingly.
- **Notification banner**: not for validation errors (never beside an error summary), not for task-relevant information (use inset or warning text), not to confirm the end of a linear journey (confirmation page). One per page, placed before the h1. Important (blue) vs Success (green); Success heading must say "Success".
- **Warning text**: for important alerts, especially where inaction has legal consequences. No icons-only meaning; keep the hidden "Warning" prefix.
- **Panel**: only on confirmation and interruption pages. Interruption panels need a required button and no other components.
- **Tabs**: not for page navigation, sequential reading, comparing across tabs, or very large content. Try simplifying first. Don't disable tabs. First tab is the most commonly needed.
- **Accordion**: only with evidence it helps. Don't hide what everyone needs, don't use for a series of questions, don't nest or combine with tabs or details. Needs JS to collapse.
- **Character count**: only when there is a real reason to limit. If users hit the backend limit, raise it. Word count for long text. Set the limit above what most need. Doesn't block input.
- **Table**: for comparing data across rows and columns, never for layout. Always a caption, `scope` on headers, right-align numbers.
- **Summary list**: for key/value facts and check answers. Not for tabular data, plain lists, or tasks. Row actions need hidden text. Summary cards only for several lists of the same kind.
- **Task list**: not for fixed-order services, not for showing answers (use a summary list). Only for long, complex services where users choose order. Try simplifying first.
- **Tag**: not interactive, no links or buttons. Adjectives, not verbs. Fewest statuses. Never colour alone. Colours updated Feb 2026 for the brand refresh.
- **Button**: one default (primary) button per page. Start button is a link. Warning button sparingly with a confirmation step. Disabled buttons: avoid unless research supports it. Sentence-case, action-specific labels; left aligned. `data-prevent-double-click` plus server-side protection.
- **File upload**: only if critical to the service. Let users reuse a file already uploaded in the journey. The enhanced version is opt-in. Specific error messages. Avoid the `required` attribute.
- **Text input / textarea**: always a visible label. No placeholder as a label or hint. No `maxlength`. Never disable paste. Use `inputmode=numeric` for whole numbers and avoid `type=number`. Set `autocomplete` and turn spellcheck off for names, references and emails. Prefix/suffix for units but not alone.
- **Back link**: always on question pages. Goes before `<main>`. Never together with breadcrumbs.
- **Header**: only for services on gov.uk, service.gov.uk or blog.gov.uk; others use Generic header (v6.3.0). Header contains only logo and GOV.UK-wide tools.
- **Exit this page**: for sensitive content, not low-risk content. Default destination is BBC Weather; Shift pressed three times also triggers it.

## 4. Accessibility
URLs: /accessibility/, /accessibility/accessibility-strategy/ (also appears as /community/accessibility-strategy), /accessibility/WCAG-2.2, /accessibility/address-issues/, /accessibility-statement/.
- Using the Design System does not make a service accessible. Teams still need their own research, design, development and testing, and ongoing improvement.
- Target (the system's own): WCAG AA across styles, components, patterns and documentation, for the latest WCAG version that has been published at least a year. Regulations take precedence. AAA only where capacity allows and AA isn't harmed.
- WCAG 2.2 (published October 2023; compliance for services due October 2024). The system was updated in 2023. Use Frontend v5.0.0 or later. Affected areas: redundant entry, target size minimum, focus not obscured, dragging movements, consistent help, accessible authentication.
- Testing methods used by the team: browser plugins (WAVE, Axe), accessibility tree inspection, automated jest-axe and html-validate on every example, manual tests to acceptance criteria. Automated tools catch only about 30% of issues (2017 GDS study), so never rely on them alone.
- Assistive tech testing: screen readers, magnifiers, high contrast and display modes, speech recognition (via Assistiv Labs, macOS and Windows). User research with disabled people for complex or sensitive components.
- Accessibility statement: the Design System publishes one, reviews it every six months, and records known bugs. Services must publish their own (Service Manual: /service-manual/helping-people-to-use-your-service/publishing-information-about-your-services-accessibility).
- When you hit an issue: record assistive tech, OS, browser, page; reproduce on your service and on the Design System examples; check you're on latest Frontend; search known-issue lists; report to GitHub.

## 5. Content and UX rules of thumb (all seen on cited pages)
- One thing per page; the question is the page heading (/get-started/labels-legends-headings, /patterns/question-pages). Put the label inside the h1 rather than using visually hidden labels (which read twice).
- Sentence case for headings, labels, buttons, statuses, accordion buttons, task names.
- Button labels name the action: "Continue", "Save and continue", "Confirm and send", "Add another address". Left aligned. One primary per page.
- Link text is descriptive; avoid new tabs; say "opens in new tab" if used.
- Hint text: one short sentence, no full stop, no links (text input, radios, checkboxes, select, task list).
- Optional fields are marked "(optional)", not with asterisks.
- Don't use placeholder text as label, hint or example.
- Don't disable buttons (unless research supports it), tabs or accordion sections.
- Don't auto-advance focus in date input.
- Don't pre-select radios, checkboxes or selects for questions.
- Don't disable paste; avoid `maxlength`.
- Don't use CAPTCHAs (/patterns/create-accounts).
- Don't ask for the same information twice; prefill or reuse.
- Error text: say what's wrong and how to fix it; avoid "valid", "please", "sorry", "oops". The same text goes in the summary and inline; keep the user's answers.
- Validate on submit, not on blur; always on the server.
- Don't use red or warning styling on error pages (not found, problem with service, unavailable).
- Don't use colour alone for meaning (tag, notification banner).
- Use Warning text for legal-consequence information; Inset text for supplementary content; keep both rare.
- Avoid images with text, icons without labels, decorative images.
- Support autofill with `autocomplete` (WCAG 1.3.5) for names, email, tel, address, DOB.
- Turn off spellcheck for names, emails, NI numbers.
- Keep GOV.UK header minimal; service name and links go in Service navigation.
- Ask only what you need; explain why when asking for sensitive data (phone, email, equality).
- "(not seen)": a blanket "don't auto-advance a form/carousel" or "plain English everywhere" statement beyond the error message guidance; those aren't claimed beyond the pages above.

## 6. Version and brand changes
URLs: /community/whats-new/, /components/header/, /components/service-navigation/, /get-started/new-type-scale, /styles/colour, /components/tag/.
- **Brand refresh (June 2025):** introduced via v4.10.0 and v5.10.0 (May 2025) for header, footer, service navigation and cookie banner (feature flag `govukRebrand`). v5.10.1 and v5.10.2 were fixes.
- v5.9.0 (Mar 2025): deprecated header service name and navigation options. v5.11.0 (Jun 2025): service navigation easier on mobile; inverse option.
- **v6.0.0 (Feb 2026), breaking:** rebrand is now default. The `govukRebrand` flag is no longer needed (remove it). Old logo and colour palette removed, Tudor crown only. Header no longer accepts service name or navigation; use Service navigation. Header container is now a `div`. Colours moved to the brand web palette. Sass architecture restructured. New type scale (14px removed; 19px and 16px fixed; 24/27/36 larger on mobile; remove `$govuk-new-typography-scale`). More flexible page template. Many deprecated APIs removed.
- v6.1.0 (Mar 2026) print improvements. v6.2.0 (Jun 2026) Sass `@use`/`@forward`, file upload improvements. v6.3.0 (Jun 2026) Generic header for services outside the GOV.UK proposition. v6.4.0 (Jul 2026) Panel interruption variant, better Date input, `inverse-text` colour. v6.5.0 (Aug 2026) Feedback and Language navigation (trial components), service navigation end-slot `align`. v6.6.0 (Oct 2026) Character count improvements.
- Header and footer are meant only for services on the GOV.UK site; others should build their own or use Generic header. Footer lets you drop OGL text if not under OGL (v5.14.0). Tag colours refreshed Feb 2026.
- Practical upgrade checks: use functional colour function rather than hex; retest custom CSS against the new type scale; update templates to Service navigation; check file upload opt-in.
