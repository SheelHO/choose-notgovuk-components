import { useEffect, useRef } from 'react';
import type { ChangeEvent, FC, FormEvent, MouseEvent, ReactNode } from 'react';
import { Button, Checkboxes, DateInput, ErrorSummary, Radios, TextInput } from '@not-govuk/components';
import { Shell } from './Shell';

/**
 * Question pages (pattern: Question pages + Validation).
 * Rules applied here:
 *  - one question per page, and the label IS the h1 (labelHeading="h1")
 *  - back link on every question page (via Shell backHref)
 *  - error summary at the top whenever there is any error, even one; headed "There is a problem"
 *  - the same text in the summary and beside the field; each summary link goes to the field itself
 *  - focus moves to the error summary when errors are shown (NotGovUK's ErrorSummary does not do
 *    this itself in v0.19.5, so Summary below does)
 *  - validate on submit and on the server, not on blur; keep the user's answers
 *  - the page <title> starts with "Error: " when there is an error (use pageTitle below)
 *  - one primary button, named for the action
 */
export type FieldKind = 'text' | 'radios' | 'checkboxes' | 'date';
export type DateField = 'day' | 'month' | 'year';
/** `field` is for date errors that belong to one box, for example "must include a month". */
export type FieldError = { message: string; kind?: FieldKind; field?: DateField };
export type Errors = Record<string, FieldError>;

/** Page <title> pattern: "Error: " prefix on error, then page name, then service name. */
export const pageTitle = (page: string, hasError: boolean, service = 'Example service'): string =>
  `${hasError ? 'Error: ' : ''}${page} - ${service}`;

/** The id of the first focusable control, as NotGovUK v0.19.5 generates it from `name`.
 *  The error summary must link here, not to the wrapper. Re-check after upgrading the package. */
export const targetId = (name: string, kind: FieldKind = 'text', field: DateField = 'day'): string =>
  ({
    text: `${name}-input`,
    radios: `${name}-radio-0`,
    checkboxes: `${name}-checkbox-0`,
    date: `${name}-${field}`,
  })[kind];

/** Renders the error summary and moves focus to it every time errors are shown.
 *  Pass a NEW `errors` object on each failed submit: focus moves when the object changes, so a second
 *  failed submit with the same message still moves focus (checking the count alone misses that).
 *  Clicking a summary link focuses the field itself. NotGovUK's ErrorSummary does neither in v0.19.5,
 *  and in a client-routed app a link to #id changes the URL but does not move focus. */
export const Summary: FC<{ errors: Errors }> = ({ errors }) => {
  const ref = useRef<HTMLDivElement>(null);
  const entries = Object.entries(errors);
  useEffect(() => {
    if (entries.length > 0) ref.current?.focus();
  }, [errors]); // eslint-disable-line react-hooks/exhaustive-deps
  if (entries.length === 0) return null;
  const items = entries.map(([name, e]) => ({ href: `#${targetId(name, e.kind, e.field)}`, children: e.message }));
  const focusField = (event: MouseEvent<HTMLDivElement>) => {
    const link = (event.target as HTMLElement).closest('a');
    const id = link?.getAttribute('href')?.split('#')[1];
    const field = id ? document.getElementById(id) : null;
    if (field) {
      event.preventDefault();
      field.focus();
      field.scrollIntoView?.({ block: 'center' });
    }
  };
  return (
    // The wrapper takes focus (tabIndex -1) so screen readers announce the summary. Clicks bubble to it.
    // eslint-disable-next-line jsx-a11y/no-static-element-interactions, jsx-a11y/click-events-have-key-events
    <div ref={ref} tabIndex={-1} onClick={focusField}>
      <ErrorSummary title="There is a problem" items={items} />
    </div>
  );
};

type QuestionProps = {
  backHref: string;
  errors?: Errors;
  onSubmit?: (event: FormEvent<HTMLFormElement>) => void;
  children?: ReactNode;
};

const QuestionForm: FC<QuestionProps> = ({ backHref, errors = {}, onSubmit, children }) => (
  <Shell backHref={backHref}>
    <Summary errors={errors} />
    {/* noValidate: validate on the server and show the GOV.UK error pattern, not the browser's */}
    <form method="post" noValidate onSubmit={onSubmit}>
      {children}
      <Button type="submit">Continue</Button>
    </form>
  </Shell>
);

type Props = Omit<QuestionProps, 'children'>;

/** Text input: full name. One "Full name" field handles the most names. */
export const FullNameQuestion: FC<Props & { defaultValue?: string }> = ({ defaultValue, ...props }) => (
  <QuestionForm {...props}>
    <TextInput
      name="fullName"
      label="What is your full name?"
      labelHeading="h1"
      labelClassModifiers="l"
      autoComplete="name"
      spellCheck={false}
      defaultValue={defaultValue}
      error={props.errors?.fullName?.message}
    />
  </QuestionForm>
);

/** Yes or no. Not pre-selected. Error wording for yes/no: "Select yes if ...". */
/** `selected` keeps the user's answer after an error or a change link. */
export const YesNoQuestion: FC<Props & { selected?: string }> = ({ selected, ...props }) => (
  <QuestionForm {...props}>
    <Radios
      name="hasPremises"
      label="Do you have a premises licence?"
      labelHeading="h1"
      labelClassModifiers="l"
      classModifiers="inline"
      options={[
        { value: 'yes', label: 'Yes', selected: selected === 'yes' },
        { value: 'no', label: 'No', selected: selected === 'no' },
      ]}
      error={props.errors?.hasPremises?.message}
    />
  </QuestionForm>
);

/** Several options, one answer, with "I do not know" where that is a valid answer. */
export const ChooseOneQuestion: FC<Props & { selected?: string }> = ({ selected, ...props }) => (
  <QuestionForm {...props}>
    <Radios
      name="eventSize"
      label="How many people will attend?"
      labelHeading="h1"
      labelClassModifiers="l"
      hint="Include staff and volunteers."
      options={[
        { value: 'under-50', label: 'Fewer than 50', selected: selected === 'under-50' },
        { value: '50-499', label: '50 to 499', selected: selected === '50-499' },
        { value: '500-plus', label: '500 or more', selected: selected === '500-plus' },
        'or',
        { value: 'unknown', label: 'I do not know', selected: selected === 'unknown' },
      ]}
      error={props.errors?.eventSize?.message}
    />
  </QuestionForm>
);

/** Date the user already knows. Day, month and year are separate fields. Do not auto-advance focus.
 *  Example date: day 13 or more and month 9 or less, so the order is unambiguous. */
export const DateQuestion: FC<Props & { defaultValue?: { day?: string; month?: string; year?: string } }> = ({
  defaultValue,
  ...props
}) => (
  <QuestionForm {...props}>
    <DateInput
      name="eventDate"
      label="What date is the event?"
      labelHeading="h1"
      labelClassModifiers="l"
      hint="For example, 27 3 2027"
      defaultValue={defaultValue}
      error={props.errors?.eventDate?.message}
    />
  </QuestionForm>
);

/** Several answers allowed, with a "none" option that cannot be combined with the others.
 *  NotGovUK v0.19.5 accepts `exclusive` on an option but discards it (checked in Checkboxes.js), so nothing
 *  unticks the other boxes. The handler below does it. Still validate on the server that "none" did not arrive
 *  together with other values, since the handler needs JavaScript. */
const untickOthers = (event: ChangeEvent<HTMLDivElement>, noneValue: string) => {
  const target = event.target as HTMLInputElement;
  if (target.type !== 'checkbox' || !target.checked) return;
  event.currentTarget.querySelectorAll<HTMLInputElement>('input[type=checkbox]').forEach((box) => {
    if (box !== target && (target.value === noneValue || box.value === noneValue)) box.checked = false;
  });
};

export const CheckboxesQuestion: FC<Props & { selected?: string[] }> = ({ selected = [], ...props }) => (
  <QuestionForm {...props}>
    <div onChange={(event) => untickOthers(event, 'none')}>
      <Checkboxes
        name="vehicles"
        label="Which of these do you own?"
        labelHeading="h1"
        labelClassModifiers="l"
        hint="Select all that apply."
        options={[
          { value: 'car', label: 'A car', selected: selected.includes('car') },
          { value: 'motorbike', label: 'A motorbike', selected: selected.includes('motorbike') },
          { value: 'van', label: 'A van', selected: selected.includes('van') },
          'or',
          { value: 'none', label: 'None of these', selected: selected.includes('none') },
        ]}
        error={props.errors?.vehicles?.message}
      />
    </div>
  </QuestionForm>
);
