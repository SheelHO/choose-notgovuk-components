# NotGovUK source guide

Based on NotGovUK v0.19.5 (source commit f91038d). If a local clone exists, inspect it; otherwise inspect the installed `@not-govuk/*` packages or [upstream source](https://github.com/daniel-ac-martin/NotGovUK). In that repository, start with `lib/simple-components/src/index.ts` (actual React exports), `lib/simple-components/assets/index.scss` (Sass forwards), then `components/<slug>/src/`, `assets/` and `spec/*.mdx` / `*.stories.tsx` (props, styles, usage, examples). The [website catalogue](catalogue.md) indexes the guidance, including when and when not to use each component. Check installed versions before relying on these details.

## Use package features before writing CSS

- Check whether the target application already installs `@not-govuk/simple-components` and imports its Sass (for example, `@use "@not-govuk/simple-components";` in its global Sass entry). The umbrella Sass forwards component styles. Do not hand-write replacements for existing GOV.UK/NotGovUK styling.
- With Vite, upstream `apps/react-router-example/vite.config.ts` aliases `@not-govuk/sass-base` to `@not-govuk/sass-base/vite` and sets `css.lightningcss.errorRecovery: true`; check whether the target app needs this. If styles are missing, investigate Sass entry, alias, rendered classes, package export conditions and build output before adding CSS.
- Import named components actually exported by `@not-govuk/simple-components`. `WidthContainer`, `VisuallyHidden` and `ButtonGroup` appear on the website but are **not** umbrella exports in v0.19.5; `Input` and `FormGroup` are. For reusable library code, individual `@not-govuk/<component>` packages may be appropriate. Never invent import paths.
- Standard variants use `classModifiers` (for example `Button classModifiers="secondary"`, `Button classModifiers="warning"`, `Panel classModifiers="confirmation"`), not an invented `secondary` boolean. See each component's source/stories for exact props.
- `GenericHeader department="home-office"` renders its header and coat logo, deriving its department colour from upstream `$govuk-colours-organisations`. Built-in props include `organisationText`, `organisationHref`, `serviceName`, `serviceHref`, `logo` and `maxContentsWidth`. `logo={null}` does **not** remove the default department coat in v0.19.5: source uses `_logo || default`, contrary to the prop comment.
- `NotGovUKPage` composes GenericHeader, ServiceNavigation, SkipLink, phase banner, BackLink/Breadcrumbs, a `<main>` and Footer. Its Sass sets Roboto/Arial fallback but does not install Roboto itself. `GovUKPage` is for permitted GOV.UK hosting. In an existing shell with a main, compose individual components instead of nesting a Page and duplicating landmarks.
- `Button`/`StartButton`/`SubmitButton`: `components/button/src/Button.tsx`; default button type is `submit`, link mode uses `href`. `NavigationMenu` and `ServiceNavigation` use `@react-foundry/anchor-list`/`@react-foundry/anchor`: preserve the target app's router if this integration is incompatible, reusing existing package classes instead of inventing a styling system.
- `lib/sass-base/src/index.scss` sets GOV.UK frontend font family to `inherit`; Page Sass defines not-govuk Roboto/Arial versus GOV.UK GDS Transport. Use the latter only in licensed contexts. The package Sass covers responsive spacing, focus, palette and component states; write project CSS only for genuinely new layout needs not supplied upstream.

## Umbrella exports in v0.19.5

`Anchor`/`A`/`Link`, `Aside`, `BackLink`, `Breadcrumbs`, `Button`/`StartButton`/`SubmitButton`, `Checkboxes`, `CookieBanner`, `DateInput`, `Details`, `ErrorMessage`, `ErrorSummary`, `Fieldset`, `FileUpload`, `FormField`, `FormGroup`, `Hint`, `Input`, `InsetText`, `Label`, `NavigationMenu`, `NotificationBanner`, `Pagination`, `Panel`, `PhaseBanner`, `Radios`, `SearchBox`, `Select`, `ServiceNavigation`, `SkipLink`, `StandaloneInput`, `SummaryCard`, `SummaryList`, `Tag`, `Table`, `Tabs`, `TaskList`, `TextInput`, `Textarea`, `WarningText`, `Footer`, `Header`, `GenericHeader`, `Page`, `GovUKPage`, `NotGovUKPage`.

## Before implementation

1. Find the component's documented purpose and exclusions in [catalogue.md](catalogue.md).
2. Verify its named export in `lib/simple-components/src/index.ts` or the installed package. `Page` variants come via `export * from '@not-govuk/page'`.
3. Read component source, styles and story for actual props, modifiers, markup and behavior. `FormField` source is `FormField.ts`, not `FormField.tsx`.
4. Verify the target application's Sass integration and browser-rendered styles. Only add local CSS when there is no suitable built-in implementation.
