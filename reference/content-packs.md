# Content packs

Starter wording and structure for the pages and messages every service needs. These are drafts to adapt with a content designer and your privacy and accessibility leads. Each pack says what to confirm. Pages read 2026-11-30.

Rules for every pack: plain English, sentence case, name the sender and the service, no jargon, descriptive links, nothing that blames the user. Replace every `<placeholder>`. Never publish placeholder text.

## 1. Cookies page

Source: [Cookies page pattern](https://design-system.service.gov.uk/patterns/cookies-page/).

**When to use:** whenever the service sets any cookie or uses similar on-device storage (local storage, service workers). Publish before public beta. Write a page specific to the service, do not link to the main GOV.UK cookie policy, do not bury it in terms and conditions. Link it from the footer and the cookie banner.

**Before writing:** audit every cookie. Sort into essential, functional, analytics and other. Note server or client set. Set a process to update the page when cookies change.

**Structure:**

```markdown
# Cookies on <service name>

Cookies are small files saved on your phone, tablet or computer when you visit a website.

We use cookies to make this service work and to understand how people use it.

## Cookies that measure how you use the service (analytics)
We use analytics cookies to count visits and see which pages are used, so we can improve the service. This information is only used by <organisation>.

| Name | Purpose | Set by | Expires |
| --- | --- | --- | --- |
| <name> | <what it does> | <third party, if any> | <expiry> |

Do you want us to use analytics cookies?
( ) Yes
( ) No        <- selected by default on a first visit; on later visits show the saved choice

[Save cookie settings]

## Cookies that remember your settings (functional)   <- only if you have any
...

## Cookies that are essential
These cookies make the service work. We do not ask for your permission to use them.

| Name | Purpose | Expires |
| --- | --- | --- |
| <session cookie> | Keeps you signed in or keeps your answers while you complete the form | <expiry> |
| <consent cookie> | Saves your cookie settings | <expiry> |
```

**Behaviour:**

- Strictly necessary cookies need no consent. Everything else (analytics generally) needs consent before it is set, by banner or saved settings.
- First visit: radios default to "No". Later visits: show the saved choice.
- After saving, show a success notification with a link back to the page the user came from.
- Without JavaScript, if consent depends on it, show a fallback page that explains how to turn JavaScript on and reload.
- Ask again when you add a new non-essential cookie type, use intrusive cookies or change how data is used. Do not set the new cookies until users agree again.

**NotGovUK:** `CookieBanner` is marked experimental in the catalogue, so check it against the current Design System banner pattern. Use `Radios` (Yes / No), `Table`, `Button` and `NotificationBanner` (success) for the page.

## 2. Accessibility statement

Sources: [Make your website or app accessible and publish an accessibility statement](https://www.gov.uk/guidance/make-your-website-or-app-accessible-and-publish-an-accessibility-statement), [Model accessibility statement](https://www.gov.uk/guidance/model-accessibility-statement).

**When to use:** public sector websites and apps must publish one. For a beta, have it before public beta. Staff-only services are assessed too, so write one. Whether a given internal service is legally in scope is for the department's accessibility lead to confirm.

**Rules:**

- Publish as an HTML page and link to it from every page, usually in the footer. For apps, make it available in the app store or on your website, in an accessible format.
- State whether the service is fully, partially or not compliant. Judge against WCAG 2.2 AA (the model statement uses 2.2).
- List what fails and why: non-compliance, disproportionate burden, or content outside the regulations. A disproportionate burden claim needs a documented assessment. Lack of time, knowledge or priority does not count.
- Offer alternatives for content people cannot access, and say how to ask.
- Give a way to report problems and a contact for requests.
- Give the preparation date, how you tested, and the date of the latest review. Review at least once a year and after major changes.
- Include the enforcement section. The model statement names the Equality and Human Rights Commission and points unhappy users to the Equality Advisory and Support Service. Northern Ireland refers to the Equalities Commission for Northern Ireland. Copy the current required wording from the model statement, do not paraphrase the legal parts.

**Structure (headings in the model statement's order):**

```markdown
# Accessibility statement for <service name>

<Organisation> wants as many people as possible to be able to use this service. For example, that means you should be able to:
- change colours, contrast levels and fonts
- zoom in up to 300% without the text spilling off the screen
- navigate most of the service using just a keyboard
- navigate most of the service using speech recognition software
- listen to most of the service using a screen reader   <- illustrative list from memory of the model statement; keep only what is true after testing, and check the current model for the exact wording

<Describe the effort made to keep the service simple and clear, and link to AbilityNet "My Computer My Way" if you wish.>

## How accessible this service is
This service is <fully | partially | not> compliant with the Web Content Accessibility Guidelines version 2.2 AA standard.

<If not fully compliant, plain-language list of what users may find difficult.>

## Feedback and contact information
<How to report a problem or ask for content in another format: email, phone with hours and cost, post. State how long a reply will take.>

## Reporting accessibility problems with this service
<Link to your form or email, and the same contact route.>

## Enforcement procedure
<Copy the current wording from the model accessibility statement.>

## Technical information about this service's accessibility
<Organisation> is committed to making this service accessible, in accordance with the Public Sector Bodies (Websites and Mobile Applications) (No. 2) Accessibility Regulations 2018.

### Compliance status
<Fully, partially or not compliant, as above.>

### Non-accessible content
#### Non-compliance with the accessibility regulations
<Each issue: what, where, WCAG criterion, when it will be fixed.>
#### Disproportionate burden
<Only if assessed and documented.>
#### Content that is not within the scope of the accessibility regulations
<For example old PDFs, if applicable.>

### What we are doing to improve accessibility
<Plan and dates.>

## Preparation of this accessibility statement
This statement was prepared on <date>. It was last reviewed on <date>.
This service was last tested on <date>. The test was carried out by <organisation>.
We tested <pages or journeys covered and how they were chosen>.
```

**What the UI can evidence:** the page exists, is linked from every footer, and its claims match the audit. The independent audit and assistive-technology testing results must come from the team. Do not write "we use a screen reader to test" unless it happened.

## 3. Privacy notice

Whether and what to publish is a legal matter. Draft with your data protection officer and base it on your DPIA. This pack only gives a plain-language structure. It is not legal advice.

```markdown
# How we use your information: <service name>

## What this service does with your information
<One or two sentences. Say why you collect it.>

## What information we collect
<List by type. Say which is required and which is optional.>

## Why we need it
<Purpose for each type of information, and the lawful basis your DPO has confirmed.>

## Who we share it with
<Named organisations and why. Say if no one.>

## How long we keep it
<Period and reason.>

## Your rights
<Access, correction, and other rights that apply. How to ask.>

## Contact and complaints
<Data protection officer contact. Link to the Information Commissioner's Office.>
```

UI rules: link to the notice from the start page and footer. Explain at the point of collection why each personal item is asked for (Design System: collect only what you need, say why). Keep personal data out of URLs, page titles and analytics.

## 4. Emails and text messages

Source: [Sending emails and text messages](https://www.gov.uk/service-manual/design/sending-emails-and-text-messages). Consider [GOV.UK Notify](https://www.notifications.service.gov.uk/) for sending.

**When to use:** only when the message meets a user need. Check whether email or text can replace a letter. Keep sensitive information out of both. Transactional messages (tied to something the user did) send promptly and need no permission, but tell users how you will use their details. Subscription messages need opt-in and an unsubscribe option. Mix channels if contact details may be stale. Do not send both at once without strong reason. Send non-urgent messages in working hours.

**Rules:**

- Key information in the first sentence, since it shows in previews.
- One important point per message.
- Name the sender clearly, usually the service name.
- Short, specific subject line.
- Emails use the user's full name. Texts do not need a name.
- Include a reference number and a way to get in touch.
- Say what to do, by when, what happens if they do not, and what happens next. Say when the process has ended.
- Link only to GOV.UK domains, show full web addresses, no redirects or tracking.
- Never include bank details or other sensitive information. Never ask for personal details. Do not attach files.

**Templates:**

```text
Subject: We have received your <thing>: reference <ref>

Dear <full name>

We have received your <thing> for <what>. Your reference is <ref>.

What happens next
We will <action> by <date>. You do not need to do anything.

If you need to contact us
Call <number> (<hours>, <cost>) and give your reference.

<Service name>
<Organisation>
```

```text
Subject: Action needed by <date>: <thing>

Dear <full name>

You need to <action> by <date>.
If you do not, <consequence>.

Go to <full GOV.UK address> to <action>. You will need <what to have ready>.

If you need help, call <number> (<hours>, <cost>) and give reference <ref>.

<Service name>
```

```text
<Service name>: we have received your <thing>. Reference <ref>. We will reply by <date>. Details: <full GOV.UK address>
```

```text
Subject: Your <thing> has ended: reference <ref>

Dear <full name>

Your <thing> has ended because <reason in plain words>. You do not need to do anything else.
If you think this is wrong, <what to do and by when>.
```

Keep a one-page list of every message the service sends (trigger, channel, template, owner) so assessors can see the whole journey.

## 5. Letters

Source: [Writing effective letters](https://www.gov.uk/service-manual/design/writing-effective-letters).

**When to use:** only when the user needs a hard copy, the layout cannot be made accessible in an email, users strongly prefer post, or security or law requires it. Honour a format the user has asked for, especially an accessible one. Use email or text for short, simple messages. Consider GOV.UK Notify for letters.

**Rules:**

- Decide what you want the reader to do and cut anything that does not help.
- Key information first: what the letter is about and what action is needed.
- A clear headline saying why they are receiving it.
- Include reference and phone numbers.
- Say what happens if they do not act.
- Plain, direct tone. No legal jargon, no stiffness because it is a letter.
- Keep it short. Use short, typeable URLs.
- Legible font sizes and never colour alone for meaning. Follow accessible print guidance.
- Changing an existing letter: bring the right people together, agree the purpose and the essential information, assess cost and impact (even an address move can change the envelope), gather evidence the current letter is failing (research, quick tests, call data), then test revisions with users.

**Template:**

```text
<Headline: why you are getting this letter>

Reference: <ref>
Date: <date>

Dear <full name>

You need to <action> by <date>.   <- or: We have decided <outcome>.

<Why, in one or two short sentences.>

What you need to do
1. <step>
2. <step>

If you do not <action>, <consequence>.

If you need help
Call <number> (<hours>, <cost>) and give your reference.
Go to <short URL>.
If you need this letter in another format, such as large print, braille or audio, tell us.

Yours sincerely
<Name or team>
```

## 6. Error and failure wording bank

Rules (Design System): say what went wrong and how to fix it. Start with the field name where it helps. Do not use "please", "sorry", "invalid", "oops" or "you forgot". Plain English. Page title starts "Error:". Summary heading "There is a problem". Each summary item links to its field and repeats the inline message.

| Case | Error message |
| --- | --- |
| Radios or checkboxes not chosen | Select <what the user is choosing> / Select yes if <question> |
| Text not entered | Enter <what is needed>, for example your first name |
| Full name | Enter your full name |
| Email missing or malformed | Enter your email address in the correct format, like name@example.com |
| Phone malformed | Enter a telephone number, like 01632 960 001, 07700 900 982 or +44 808 157 0192 |
| Number | Enter <thing> in numbers, like 12 |
| Number too big or small | <Thing> must be <limit> or less / <limit> or more |
| Date missing | Enter <thing>'s date, like 27 3 2007 / <Date> must include a <day / month / year> |
| Date impossible | <Date> must be a real date |
| Date out of range | <Date> must be in the past / in the future / after <date> |
| Too many characters | <Thing> must be <n> characters or less (or use the character count) |
| Wrong format | <Thing> must be <format>, like <example> |
| File missing | Select a file |
| File wrong type | The selected file must be a <types> |
| File too large | The selected file must be smaller than <size> |
| File empty | The selected file is empty |
| File virus found | The selected file contains a virus |
| Nothing selected from list | Select <thing> from the list |
| Not eligible (not an error) | Say "You cannot use this service" plus the reason and what to do instead, on a normal page |

Failure pages (see templates/ErrorPages.tsx):

| Page | Heading | Body |
| --- | --- | --- |
| Page not found | Page not found | If you typed the web address, check it is correct. If you pasted the address, check you copied the entire address. If the web address is correct or you selected a link or button, <contact route>. |
| Problem with the service | Sorry, there is a problem with the service | Try again later. <What happens to their answers: say whether they were saved.> <Contact route.> |
| Service unavailable | Sorry, the service is unavailable | You will be able to use the service from <time and date>. <Alternative route or contact.> |
| Session timeout (warning) | A heading that says you will reset or sign the user out soon, and why | Say how long is left, what will be lost, and give a Continue button. Wording here is a structure, not the Design System text: copy the current wording from the Design System timeout warning pattern before use. |
| Session timeout (after) | A heading that says the user has been signed out or their answers deleted | Say the time limit, whether anything was saved, and how to start again. |

The not found, problem and unavailable body wording above follows the rules in design-system-practice.md section 5 (this skill's notes), not the Design System's exact text. Check each wording against the current Design System pages (validation patterns and the failure pages) before release, and have a content designer review. The `audit-ui.py` script flags banned wording in the source.

## 7. Where to keep these

- Pages go in the app's routes and are linked from the footer (cookies, accessibility, privacy).
- Message and letter templates live in a content file or in GOV.UK Notify, with a log of every message the service sends.
- Record who owns each page, the review date and the trigger for updating it. The cookies page changes with cookies, the accessibility statement at least yearly, the privacy notice with the DPIA.
