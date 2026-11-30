# GOV.UK Service Standard: 14 points (summary)

Source: https://www.gov.uk/service-manual/service-standard (fetched 2026-11-30, paraphrased).
Caveat: several point pages (6, 7, 8, 12) give expectations rather than an explicit evidence checklist; "UI-relevant" labels are my judgement.
Pages 1, 5, 7, 12 list fewer than 5 items on the source page; I did not pad them.

## 1. Understand users and their needs
URL: https://www.gov.uk/service-manual/service-standard/point-1-understand-user-needs
Why: Understanding the wider context and testing assumptions early reduces the risk of building the wrong thing and helps meet needs simply and cheaply.
Evidence:
- User research into needs (including secondary research where relevant)
- Quick throwaway prototypes used to test hypotheses
- Use of analytics and other data (call centre, third-party service data) to understand the problem
- Understanding of what users are trying to achieve overall, beyond their interaction with government
UI-relevant: prototypes for testing; research insights driving design; analytics instrumentation in the front end.

## 2. Solve a whole problem for users
URL: https://www.gov.uk/service-manual/service-standard/point-2-solve-a-whole-problem
Why: Disconnected services make it hard for users to get what they need, but services must not grow so big they become hard to use.
Evidence:
- How the service connects to other services/content as one complete journey
- Understanding of real constraints (e.g. legislation), worked through with policy colleagues
- Scope matches how users think (not too narrow or broad)
- Checked whether others already solved the problem (including with AI) and reused solutions
- Journey agreed with the organisations responsible for each part
- Alternatives to building a service considered (content, campaign, partnership, shared data/APIs)
- Works openly (shares research, maps, roadmaps)
- Reduces repeat requests for the same information, while protecting privacy
UI-relevant: start/end points and links into adjacent services; journey consistency; not asking for data twice; reusing existing patterns.

## 3. Provide a joined up experience across all channels
URL: https://www.gov.uk/service-manual/service-standard/point-3-join-up-across-channels
Why: The experience must make sense whichever channel people use, so nobody gets a worse service for lacking digital access or skills, and failure demand falls.
Evidence:
- Team has authority to find the best solution
- Front-line and policy staff take part in research and priority setting
- Designers/researchers work directly with front-line staff
- Online and offline touchpoints (call scripts, letters) are tested and changed
- Online and offline data/research inform each other
- Front-line staff understand the online service and are told of changes
- Cross-channel effects of changes are anticipated with operations
- Digital take-up plans don't hide phone/paper/in-person contact options
- Internal process/system barriers identified, with a plan to fix
UI-relevant: findable alternative contact routes (phone/paper) in the interface; consistent wording with letters/emails; clear help and error states.

## 4. Make the service simple to use
URL: https://www.gov.uk/service-manual/service-standard/point-4-make-the-service-simple-to-use
Why: People expect services to work well; complexity wastes public money and erodes trust.
Evidence:
- Users complete the task simply, ideally first time and with minimal help
- Regular usability testing with current and potential users
- Every user-facing part tested, including offline items such as letters
- Works across the range of devices users actually use
- Consistent experience start to finish, matching GOV.UK design
- All text (online and offline) follows the GOV.UK style guide
UI-relevant: ALL of these (task completion, usability testing, responsive/cross-device, GOV.UK Design System consistency, content style).

## 5. Make sure everyone can use the service
URL: https://www.gov.uk/service-manual/service-standard/point-5-make-sure-everyone-can-use-the-service
Why: Services must work for everyone, there is a legal duty to consider everyone's needs, and accessible design benefits all users.
Evidence:
- Accessibility standards met for online and offline parts
- No group in the intended audience is excluded
- Research included representative participants, including people with access needs
- People lacking digital skills or access can still use the service, with assisted digital support filling gaps
UI-relevant: WCAG-level accessibility in markup/CSS/JS (semantics, keyboard, contrast, focus, screen reader behaviour); accessibility statement; testing with assistive tech; works without relying on JS where feasible.

## 6. Have a multidisciplinary team
URL: https://www.gov.uk/service-manual/service-standard/point-6-have-a-multidisciplinary-team
Why: A mix of skills with decision makers on the team lets it respond quickly to what it learns about users.
Evidence (expectations):
- Team composition fits the current phase; members co-located where possible
- Expertise in offline channels and back-end systems
- Access to specialists (legal, policy, industry)
- Sustainable use of contractors/suppliers
- For AI services, someone understands how it works and its impact
UI-relevant: designers, researchers and front-end developers embedded in the team (content designer, interaction designer, developer roles present).

## 7. Use agile ways of working
URL: https://www.gov.uk/service-manual/service-standard/point-7-use-agile-ways-of-working
Why: Getting a service in front of real users early lets teams learn and lowers the risk of building the wrong thing.
Evidence (expectations):
- Iterative working: review progress, learn, adjust
- Agile governance keeping the right people informed at the right level (including senior leaders)
- Where proportionate, service tested with a minister or senior stakeholder
UI-relevant: small shippable UI increments; showing prototypes/working builds in show-and-tells; frequent testing of the front end.

## 8. Iterate and improve frequently
URL: https://www.gov.uk/service-manual/service-standard/point-8-iterate-and-improve-frequently
Why: Services are never finished; without ongoing improvement beyond maintenance they stop meeting user needs.
Evidence (inferred from page content, no explicit checklist):
- Capacity, resources and technical flexibility to iterate frequently
- Ability to make substantial improvements throughout the service's life
- Work goes beyond bug fixes, patches and content updates
- Effort focused on highest-value improvements, with organisational support
UI-relevant: front-end architecture that makes changes cheap (components, tests, CI); evidence of UI changes driven by research/analytics.

## 9. Create a secure service which protects users' privacy
URL: https://www.gov.uk/service-manual/service-standard/point-9-create-a-secure-service
Why: Government holds personal and sensitive data; failures could endanger people and infrastructure and erode trust.
Evidence:
- Follows Secure by Design principles
- Accountable senior leaders aware of security risks
- Security plan and budget for the service's lifetime
- Due diligence on third-party software
- User research informs security processes that are usable
- Data collected/processed/stored securely and respecting privacy
- Current security risk assessment with protections
- Works with business and information risk teams
- Vulnerabilities anticipated and managed; controls tested regularly
UI-relevant: third-party scripts/dependencies vetted (e.g. npm packages); secure forms, input handling, CSP, cookies and consent; usable security flows (sign-in, error messages); minimal data collection in forms.

## 10. Define what success looks like and publish performance data
URL: https://www.gov.uk/service-manual/service-standard/point-10-define-success-publish-performance-data
Why: Clear measures show whether the service solves its problem, flag issues early, and publishing data shows value for public money.
Evidence:
- Metrics showing how well the problem is solved
- Ongoing tracking against them
- Fixes/improvements decided from performance data
- Data from all channels, online and offline
- Metrics refined as understanding grows
- For central government, mandatory KPIs published
UI-relevant: analytics tagging, event tracking, funnel/completion-rate measurement (with consent handled properly).

## 11. Choose the right tools and technology
URL: https://www.gov.uk/service-manual/service-standard/point-11-choose-the-right-tools-and-technology
Why: Technology choices are a major investment that shape the ability to build, improve and run the service sustainably.
Evidence:
- Tools let the team build and run cost-effectively (automation)
- Sound build-or-buy decisions, using common platforms where appropriate
- Understanding of how technology (including AI) works
- Total cost of ownership understood; open standards avoid lock-in
- Plan for legacy technology
- Considered effect of tech choices on UX and inclusion (including reliability of information and decisions)
UI-relevant: front-end framework/tooling choices; progressive enhancement and performance; avoiding lock-in via standard HTML/CSS/JS; AI-generated content reliability in the UI.

## 12. Make new source code open
URL: https://www.gov.uk/service-manual/service-standard/point-12-make-new-source-code-open
Why: Public money funds the code, so it should be reusable; open code cuts duplicated cost and supplier dependence.
Evidence (expectations):
- New code written in the open from the start in a public repository (no secrets/credentials)
- Team retains IP and releases under an open licence
- Any closed code has a convincing explanation (e.g. sensitive unannounced policy)
UI-relevant: front-end code in a public repo with licence; no secrets in client code; reusable components shared.

## 13. Use and contribute to open standards, common components and patterns
URL: https://www.gov.uk/service-manual/service-standard/point-13-use-common-standards-components-patterns
Why: Reusing tested components/patterns saves effort and gives good UX cheaply; open standards ease integration and reduce lock-in.
Evidence:
- Open standards used (or a new one proposed if none fits)
- Standard government technology components used where practical
- Flexible technology (APIs, authoritative data sources)
- Common components/patterns used, and new/adapted ones shared (e.g. to the GOV.UK Design System)
- Useful non-sensitive data published as open machine-readable data under the Open Government Licence
UI-relevant: use of the GOV.UK Design System/Frontend components and patterns; documenting and contributing deviations or new patterns; open web standards.

## 14. Operate a reliable service
URL: https://www.gov.uk/service-manual/service-standard/point-14-operate-a-reliable-service
Why: Users need services available at all hours, often with little flexibility about when, so downtime or slowness can deny people help.
Evidence:
- High uptime and fast response for the online service
- Regular releases without significant downtime; easy environment setup and test data
- Ongoing team-owned quality assurance, not just automated tools
- Testing in an environment close to live
- Monitoring with a proportionate, sustainable response plan
- Tracking user outcomes and ethical issues such as bias, not only technical faults
- Removing organisational/contractual barriers to availability
UI-relevant: front-end performance (page weight, load speed), graceful degradation/error pages, automated and cross-browser tests, client-side error monitoring.

---

## What assessors look for at alpha, beta and live
Sources: https://www.gov.uk/service-manual/service-assessments/how-service-assessments-work ; https://www.gov.uk/service-manual/agile-delivery/how-the-beta-phase-works

The "how service assessments work" page does not set out phase-specific criteria; the panel's questions depend on the service and phase, measured against the 14 points. Common to all phases: show the whole journey including non-happy paths and offline channels, explain support-staff processes and skills, and expect questions about any use of AI (including AI tools used to design/build).

- Alpha: a prototype good enough to test the riskiest assumptions (not necessarily the full journey); user needs and/or a rough journey map; evidence of research and hypothesis testing; early view of team, technology and whole-problem scope. (Alpha-specific points are from the assessments page.)
- Beta (private and public; assessment before public beta): capacity to keep iterating; continued user research and early data against the success metrics set in alpha; fit with the wider journey (agree GOV.UK join-up/subdomain with GDS before public beta for GOV.UK transactions); progress on legacy tech, contracts and change programmes; secure data sharing and privacy; progress across channels (letters, phone, assisted digital) with operational colleagues; regular accessibility testing and research with disabled people, audit issues fixed, exclusion risks identified; ability to explain technology approach (safe deployment, security, cookies, open source, availability, testing). Book at least 6 weeks ahead.
- Live (separate assessment to move from public beta): service run at scale in public beta first, with the legacy service kept running until the new one goes live; accessibility statement published (needed from public beta); performance data/KPIs published; evidence of the ongoing improvement and reliable operation expected by points 8, 10 and 14.
- Note: live-phase expectations beyond the above are inferred from the standard and beta guidance, not from an explicit page; check the live phase guidance in the Service Manual.
