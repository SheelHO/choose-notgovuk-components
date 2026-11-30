import type { FC } from 'react';
import { Panel, SubmitButton, SummaryList } from '@not-govuk/components';
import { Shell } from './Shell';

/**
 * Check answers (pattern: Check answers) and Confirmation (pattern: Confirmation pages).
 * Check answers: title says what to do and that submitting is not yet final; grouped answers;
 * change links carry visually hidden context; the button names the action.
 */
const change = (href: string, what: string) => ({
  href,
  children: (
    <>
      Change<span className="govuk-visually-hidden"> {what}</span>
    </>
  ),
});

export const CheckAnswers: FC = () => (
  <Shell backHref="/event-date">
    <h1 className="govuk-heading-l">Check your answers before sending your application</h1>

    <h2 className="govuk-heading-m">Applicant details</h2>
    <SummaryList
      items={[
        { name: 'Full name', children: 'Sarah Philips', actions: change('/full-name?change=1', 'full name') },
        // Skipped optional questions show "Not provided"
        { name: 'Phone number', children: 'Not provided', actions: change('/phone?change=1', 'phone number') },
      ]}
    />

    <h2 className="govuk-heading-m">Event details</h2>
    <SummaryList
      items={[{ name: 'Date', children: '27 March 2027', actions: change('/event-date?change=1', 'event date') }]}
    />

    <h2 className="govuk-heading-m">Now send your application</h2>
    <p className="govuk-body">By submitting this application you are confirming that, to the best of your knowledge, the details you are providing are correct.</p>

    <form method="post">
      <SubmitButton preventDoubleClick>Confirm and send</SubmitButton>
    </form>
  </Shell>
);

/** Confirmation: panel, reference, what happens next and when, contact route, feedback.
 *  The panel is not interactive and is used here only because the transaction is complete. */
export const Confirmation: FC<{ reference: string }> = ({ reference }) => (
  <Shell>
    <Panel classModifiers="confirmation" title="Application complete">
      Your reference number
      <br />
      <strong>{reference}</strong>
    </Panel>

    <p className="govuk-body">We have sent you a confirmation email.</p>

    <h2 className="govuk-heading-m">What happens next</h2>
    <p className="govuk-body">We will review your application and contact you within 10 working days.</p>

    <h2 className="govuk-heading-m">If you need help</h2>
    <p className="govuk-body">Phone 0300 000 0000, Monday to Friday, 8am to 6pm. Calls cost up to 10p a minute.</p>

    <p className="govuk-body">
      <a className="govuk-link" href="/feedback">
        What did you think of this service?
      </a>{' '}
      (takes 30 seconds)
    </p>
  </Shell>
);
