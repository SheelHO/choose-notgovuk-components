---
name: "choose-notgovuk-components"
description: "Choose and reuse NotGovUK's real React components, Sass and department themes from project context, local source and the indexed website."
version: 2
created: "2026-11-27"
updated: "2026-11-27"
---
## When to Use
Use when suggesting or implementing GOV.UK-inspired UI for public or internal government services, especially Home Office. Read [the website catalogue](reference/catalogue.md) and [source guide](reference/source-guide.md). If local NotGovUK source isn't available, use installed package sources and live documentation.

## Procedure
1. Identify department, internal/public audience, hosting domain, user journey, stack and existing shell. Only ask for missing facts that change component choice.
2. Choose the correct header/page variant: GOV.UK Header/GovUKPage only for eligible gov.uk hosts; GenericHeader/NotGovUKPage for off-domain departmental services. If the organisation is the Home Office, `department="home-office"` supplies a black header with purple border via package Sass. In an existing application shell, compose the header rather than nesting a second Page/main.
3. For each need use reference/catalogue.md for documented when/when-not-to-use, then locate the local NotGovUK repository (if present) and read components/<slug>/ source/stories and the actual export list in lib/simple-components/src/index.ts (or installed package). Use built-in props/classModifiers and existing package styles, not handwritten CSS to mimic NotGovUK. Import only exported components; start from already installed dependencies.
4. Locate the target application's Sass entry, installed packages and bundler configuration; check compilation and DOM classes before claiming a component lacks styles. Preserve its router, auth shell, skip link and single main; NotGovUK navigation uses React Foundry links and may require adaptation for other routers.
5. Distinguish mirrored GOV.UK patterns from Unofficial, Internal and Experimental components. Validate keyboard/focus/responsive behavior; add local CSS only for actual app-specific layout not provided by upstream, and say why.

## Implement with minimal prompting
- If the user asks for a page, flow, component or change, **implement it**, rather than returning a component shortlist or asking for a detailed specification. Infer domain, audience, department, stack, layout, routes, data models and existing copy from the current repo, nearby screens and linked tickets. Do not assume any organisation, host or framework without evidence.
- Trace the existing user journey and reuse the nearest route, shell, data loader, error handling, components, styles and tests. Choose the smallest complete vertical slice: working navigation, real data where available, empty/error states and accessible form behaviour. Do not invent backend writes, permissions, links or fake data; if an action has no implementation, leave it clearly non-interactive and say what blocks it.
- Ask only when proceeding would risk data loss/security, require an irreversible action, or force a genuinely ambiguous product decision with materially different outcomes. Otherwise make a reasonable assumption, implement, and state the assumption briefly afterward.
- Finish by running relevant checks and inspecting the rendered page at desktop/mobile, including keyboard focus, error states and actual loaded Sass. Report what changed, what was verified and any real blocker; do not stop at a plan or a screenshot.

## Pitfalls
- Do not confuse the NotGovUK site's GOV.UK-like demo banner with permission to use GOV.UK-only branding off-domain. GenericHeader offers its own coat logo and Home Office department colour; don't fabricate a second header or purple links/buttons.
- Do not invent props: Button uses classModifiers="secondary", not a secondary boolean; check actual umbrella exports before suggesting an import. Default logo={null} does not remove GenericHeader's default coat in v0.19.5 despite its comment.
- Do not suggest building CSS to copy NotGovUK components: compiled Sass already supplies them. `Page` brings its own header, footer and main. GenericHeader's usage text targets public off-domain services but its department-colour examples explicitly support internal apps.
- Site catalogue covers all 57 sitemap pages at indexing time, not every live action; destructive/submitting/external controls were not exhaustively clicked. NotGovUK framework is experimental; a component recommendation is not a framework migration.

## Verification
1. Check selected component's documented exclusions, named export, source props and story against installed package.
2. Confirm the package Sass entry renders expected department style and focus/keyboard behaviour in the actual application before proposing custom CSS.
3. For internal Home Office confirm dark header and purple border without GOV.UK-only header/logotype or licensed font.