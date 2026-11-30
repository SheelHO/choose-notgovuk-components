import { useEffect, useRef } from 'react';
import type { FC, FormEvent, ReactNode } from 'react';
import { Button, DateInput, ErrorSummary, Radios, TextInput } from '@not-govuk/components';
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
export type FieldError = { message: string; kind?: FieldKind };
export type Errors = Record<string, FieldError>;

/** Page <title> pattern: "Error: " prefix on error, then page name, then service name. */
export const pageTitle = (page: string, hasError: boolean, service = 'Example service'): string =>
  `${hasError ? 'Error: ' : ''}${page} - ${service}`;

/** The id of the first focusable control, as NotGovUK v0.19.5 generates it from `name`.
 *  The error summary must link here, not to the wrapper. Re-check after upgrading the package. */
export const targetId = (name: string, kind: FieldKind = 'text'): string =>
  ({
    text: `${name}-input`,
    radios: `${name}-radio-0`,
    checkboxes: `${name}-checkbox-0`,
    date: `${name}-day`,
  })[kind];

/** Renders the error summary and moves focus to it when errors appear. */
export const Summary: FC<{ errors: Errors }> = ({ errors }) => {
  const ref = useRef<HTMLDivElement>(null);
  const entries = Object.entries(errors);
  useEffect(() => {
    if (entries.length > 0) ref.current?.focus();
  }, [entries.length]);
  if (entries.length === 0) return null;
  const items = entries.map(([name, e]) => ({ href: `#${targetId(name, e.kind)}`, children: e.message }));
  return (
    <div ref={ref} tabIndex={-1}>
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
export const YesNoQuestion: FC<Props> = (props) => (
  <QuestionForm {...props}>
    <Radios
      name="hasPremises"
      label="Do you have a premises licence?"
      labelHeading="h1"
      labelClassModifiers="l"
      classModifiers="inline"
      options={[
        { value: 'yes', label: 'Yes' },
        { value: 'no', label: 'No' },
      ]}
      error={props.errors?.hasPremises?.message}
    />
  </QuestionForm>
);

/** Several options, one answer, with "I do not know" where that is a valid answer. */
export const ChooseOneQuestion: FC<Props> = (props) => (
  <QuestionForm {...props}>
    <Radios
      name="eventSize"
      label="How many people will attend?"
      labelHeading="h1"
      labelClassModifiers="l"
      hint="Include staff and volunteers."
      options={[
        { value: 'under-50', label: 'Fewer than 50' },
        { value: '50-499', label: '50 to 499' },
        { value: '500-plus', label: '500 or more' },
        'or',
        { value: 'unknown', label: 'I do not know' },
      ]}
      error={props.errors?.eventSize?.message}
    />
  </QuestionForm>
);

/** Date the user already knows. Day, month and year are separate fields. Do not auto-advance focus.
 *  Example date: day 13 or more and month 9 or less, so the order is unambiguous. */
export const DateQuestion: FC<Props> = (props) => (
  <QuestionForm {...props}>
    <DateInput
      name="eventDate"
      label="What date is the event?"
      labelHeading="h1"
      labelClassModifiers="l"
      hint="For example, 27 3 2027"
      error={props.errors?.eventDate?.message}
    />
  </QuestionForm>
);
