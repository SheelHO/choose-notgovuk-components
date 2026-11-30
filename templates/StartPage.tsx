import type { FC } from 'react';
import { InsetText, StartButton } from '@not-govuk/components';
import { Shell } from './Shell';

/**
 * Start page for a linear transaction (pattern: Start using a service).
 * Say what the service is for, cost, time, other ways to apply, and what users need.
 * Do not put complex eligibility rules here: check them inside the service.
 * Replace every placeholder with real content from your research.
 */
export const StartPage: FC = () => (
  <Shell>
    <h1 className="govuk-heading-xl">Apply for a licence</h1>
    <p className="govuk-body">Use this service to apply for a licence.</p>
    <p className="govuk-body">It takes about 10 minutes. There is no fee to apply.</p>

    <h2 className="govuk-heading-m">Before you start</h2>
    <p className="govuk-body">You will need:</p>
    <ul className="govuk-list govuk-list--bullet">
      <li>your contact details</li>
      <li>the date of the event</li>
    </ul>

    <InsetText>
      You can also apply by phone on 0300 000 0000, Monday to Friday, 8am to 6pm. Calls cost up to 10p a minute.
    </InsetText>

    {/* StartButton renders a link styled as a button. Name the action. */}
    <StartButton href="/full-name">Start now</StartButton>
  </Shell>
);

export default StartPage;
