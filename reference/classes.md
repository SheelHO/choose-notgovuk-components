# Offline NotGovUK component and CSS class reference

Snapshot: NotGovUK v0.19.5, source commit `f91038d` (2026-11-27). The names below come from `lib/simple-components/src/index.ts`, component `src/` and `assets/`, and `lib/simple-components/assets/index.scss`. This is a **class/selection index**, not a copy of the stylesheet or a promise about other versions. Use this file and [catalogue.md](catalogue.md) offline; do not fetch the website to select components. Check the *target application's installed package* when available, especially if its version differs.

## Getting the styles

Use the installed `@not-govuk/simple-components` React exports. Its Sass umbrella forwards the component Sass (including `@not-govuk/page`); if the app explicitly uses Sass, `@use "@not-govuk/simple-components";` is the entry point. In some bundlers component imports themselves load their Sass. Inspect the app's existing integration and compiled CSS before adding an import or local styles. The classes below are **not substitutes for importing the Sass**. Use component props and markup rather than manually recreating complex widgets from class names. `classModifiers="x"` produces a `--x` variant; `className` adds a normal class. For router-incompatible components, use native markup plus these installed Sass classes.

## Components (umbrella exports unless noted)

| Component | Main CSS class | Useful existing elements / variants |
| --- | --- | --- |
| `Aside` | `not-govuk-aside` | Unofficial |
| `BackLink` | `govuk-back-link` | `govuk-back-link--inverse`; do not pair with breadcrumbs |
| `Breadcrumbs` | `govuk-breadcrumbs` | `__list`, `__list-item`, `__link` |
| `Button`, `SubmitButton`, `StartButton` | `govuk-button` | `--secondary`, `--warning`, `--inverse`, `--start`; `StartButton` adds the start icon |
| `Checkboxes` | `govuk-checkboxes` | `__item`, `__input`, `__label`, `__hint`, `__conditional`; `--small` |
| `CookieBanner` | `govuk-cookie-banner` | `__message`, `__heading`, `__content` (actions are rendered inside the content) |
| `DateInput` | `govuk-date-input` | `__item`, `__label`, `__input` |
| `Details` | `govuk-details` | `__summary`, `__summary-text`, `__text` (use native `<details>` if not using component) |
| `ErrorMessage` | `govuk-error-message` | Pair with `ErrorSummary` |
| `ErrorSummary` | `govuk-error-summary` | `__title`, `__body`, `__list` |
| `Fieldset` (`FieldSet` source) | `govuk-fieldset` | `__legend`, `__legend--s/m/l/xl`, `__heading` |
| `FileUpload` | `govuk-file-upload` | Uses `FormGroup`/input; handle upload separately |
| `FormField`, `FormGroup` | `govuk-form-group` | `--error`; form-field wrapper delegates to input types |
| `Hint` | `govuk-hint` | — |
| `Input`, `TextInput` | `govuk-input` | `--error`, `--width-2/3/4/5/10/20/30`, `__wrapper`, `__prefix`, `__suffix`; `TextInput` composes `FormGroup` + `Input` |
| `InsetText` | `govuk-inset-text` | Do not use to draw attention to critical information |
| `Label` | `govuk-label` | `--s/m/l/xl` |
| `Link` / `A` / `Anchor` | `govuk-link` | Uses React Foundry routing; in another router use its link with this class |
| `NavigationMenu` | `not-govuk-navigation-menu` | `__list`, `__list__item`; React Foundry links |
| `NotificationBanner` | `govuk-notification-banner` | `--success`, `__header`, `__title`, `__content`, `__heading`, `__link` |
| `Pagination` | `govuk-pagination` | `__prev`, `__next`, `__list`, `__item`, `__link`, `__link-title`, `__link-label`; `--block` |
| `Panel` | `govuk-panel` | `--confirmation`, `--interruption`; use for outcomes, not ordinary body content |
| `PhaseBanner` | `govuk-phase-banner` | `__content`, `__tag`, `__text` (tag extends the upstream `__content__tag` style) |
| `Radios` | `govuk-radios` | `__item`, `__input`, `__label`, `__hint`, `__conditional`; `--inline`, `--small` |
| `SearchBox` | `not-govuk-search-box` | Unofficial/experimental; builds on standalone input |
| `Select` | `govuk-select` | `--error`; last resort for public-facing choice questions |
| `ServiceNavigation` | `govuk-service-navigation` | `__container`, `__list`, `__item`, `__item--active`, `__link`, `__link--active`; React Foundry links |
| `SkipLink` | `govuk-skip-link` | Target the existing main ID |
| `StandaloneInput` | `not-govuk-standalone-input` | `__input`, `__button`; unofficial/experimental |
| `SummaryCard` | `govuk-summary-card` | `__title-wrapper`, `__title`, `__actions`, `__content` |
| `SummaryList` | `govuk-summary-list` | `__row`, `__key`, `__value`, `__actions`; `--no-border` |
| `Tag` | `govuk-tag` | `--grey/green/turquoise/blue/purple/pink/red/orange/yellow` |
| `Table` | `govuk-table` | `__caption`, `__head`, `__body`, `__row`, `__header`, `__cell`; numeric `__header--numeric` / `__cell--numeric` |
| `Tabs` | `govuk-tabs` | `__list`, `__list-item`, `__list-item--selected`, `__tab`, `__panel` |
| `TaskList` | `govuk-task-list` | `__item`, `__name-and-hint`, `__link`, `__hint`, `__status` |
| `Textarea` | `govuk-textarea` | `--error` |
| `WarningText` | `govuk-warning-text` | `__icon`, `__text` |
| `Footer` | `govuk-footer` | `__meta`, `__navigation`, `__link`; `--home-office` via `department` |
| `Header` | `govuk-header` | GOV.UK-domain only |
| `GenericHeader` | `govuk-generic-header` | `--home-office` via `department="home-office"`; `__container`, `__logo`, `__homepage-link`, `__logotype`, `__logotype-text`, `__product-link` |
| `Page`, `GovUKPage`, `NotGovUKPage` | `govuk-template` | `govuk-template__page`, `__header`, `__middle`, `__container`, `__main`, `__footer`; `__page--not-govuk` for the latter. These supply a full shell/`<main>`; do not nest within another shell. |

`ButtonGroup` (`govuk-button-group`), `VisuallyHidden` (`govuk-visually-hidden`) and `WidthContainer` (`govuk-width-container`) exist as **individual packages**, but are not named umbrella exports in v0.19.5. Do not import them from `@not-govuk/simple-components`.

## Plain markup/layout classes (when a component is not appropriate)

- Typography: `govuk-heading-xl/l/m/s`, `govuk-caption-xl/l/m`, `govuk-body`, `govuk-body-l`, `govuk-body-s`, `govuk-link`, `govuk-list`, `govuk-list--bullet`, `govuk-list--number`.
- Layout: `govuk-width-container`, `govuk-main-wrapper`, `govuk-grid-row`, `govuk-grid-column-one-half`, `govuk-grid-column-one-third`, `govuk-grid-column-two-thirds`, `govuk-grid-column-full` (confirm compiled Sass includes the grid in your app).
- Spacing and width utilities (if compiled): `govuk-!-margin-top-4`, `govuk-!-margin-bottom-4`, `govuk-!-padding-4`, `govuk-!-width-full`, `govuk-!-width-one-half`, `govuk-!-width-two-thirds`. Other spacing values should be verified in the installed stylesheet, not guessed.
- `govuk-visually-hidden` for genuine screen-reader-only context; `govuk-section-break`, `govuk-section-break--visible`, `govuk-section-break--m/l/xl` for section separation.

For an off-domain Home Office service, use `GenericHeader`/`NotGovUKPage` styling, **not** `govuk-header`, GOV.UK logo or GDS Transport. In an existing app shell, reuse its header/skip link/main. If its router is not React Router/React Foundry, do not render NotGovUK link/navigation components that require that context; keep the app router's Link, applying `govuk-link`, `govuk-service-navigation__*` or `not-govuk-navigation-menu__*` classes to equivalent accessible markup. Do not assume these classes provide behaviour (menu toggles, tabs, form validation, focus management) on their own.
