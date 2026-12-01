// govuk-frontend ships JavaScript without type declarations. Only what the templates use is declared.
declare module 'govuk-frontend' {
  export class ExitThisPage {
    constructor($root: Element, config?: Record<string, unknown>);
  }
}
