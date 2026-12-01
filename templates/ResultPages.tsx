import type { FC } from 'react';
import { Button, InsetText, WarningText } from '@not-govuk/components';
import { Shell } from './Shell';

/**
 * Results pages for "check if you can" services (shape: Check if you can / find out).
 * The result is a normal page, not an error: no error summary, no red, no "Error:" in the title.
 * The h1 states the outcome in plain words. Then say what to do next, what it costs and how long it takes.
 * Keep the user's answers out of the title and the URL. Nothing here is saved.
 */
export const ResultCanApply: FC<{ startHref: string }> = ({ startHref }) => (
  <Shell backHref="/proof">
    <h1 className="govuk-heading-l">You can apply for a parking permit</h1>
    <p className="govuk-body">Based on your answers, you live in a zone where permits are available.</p>

    <h2 className="govuk-heading-m">What you need to apply</h2>
    <ul className="govuk-list govuk-list--bullet">
      <li>your vehicle registration number</li>
      <li>proof of address dated in the last 3 months</li>
    </ul>
    <p className="govuk-body">It costs £60 a year. It takes about 10 minutes to apply.</p>
    <WarningText>You must apply before you park. You can get a fine if you park without a permit.</WarningText>
    <Button href={startHref}>Apply for a permit</Button>
  </Shell>
);

export const ResultCannotApply: FC<{ reason: string }> = ({ reason }) => (
  <Shell backHref="/proof">
    <h1 className="govuk-heading-l">You cannot apply for a parking permit</h1>
    <p className="govuk-body">{reason}</p>
    <InsetText>You can still pay to park in the visitor bays. Phone 0300 000 0000, Monday to Friday, 8am to 6pm, if you think this is wrong.</InsetText>
    <h2 className="govuk-heading-m">What you can do instead</h2>
    <ul className="govuk-list govuk-list--bullet">
      <li>
        <a className="govuk-link" href="/visitor-parking">
          find out about visitor parking
        </a>
      </li>
    </ul>
  </Shell>
);
