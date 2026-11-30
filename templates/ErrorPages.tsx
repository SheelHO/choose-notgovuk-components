import type { FC } from 'react';
import { Shell } from './Shell';

/**
 * The three failure pages every service needs (patterns: Page not found, There is a problem
 * with the service, Service unavailable). Rules: plain wording, no blame, no jokes, no error
 * codes, no red or warning styling, and always a contact route. Do not use "404" or "technical
 * difficulties". Keep these as separate pages for separate situations.
 */
export const PageNotFound: FC = () => (
  <Shell>
    <h1 className="govuk-heading-l">Page not found</h1>
    <p className="govuk-body">If you typed the web address, check it is correct.</p>
    <p className="govuk-body">If you pasted the web address, check you copied the entire address.</p>
    <p className="govuk-body">
      If the web address is correct or you selected a link or button, phone 0300 000 0000 if you need help.
    </p>
  </Shell>
);

/** Unexpected error. Say what happened to the answers the user entered. */
export const ProblemWithService: FC = () => (
  <Shell>
    <h1 className="govuk-heading-l">Sorry, there is a problem with the service</h1>
    <p className="govuk-body">Try again later.</p>
    <p className="govuk-body">We have saved your answers. They will be available for 30 days.</p>
    <p className="govuk-body">Phone 0300 000 0000 if you need help.</p>
  </Shell>
);

/** Deliberate closure. Say when it returns, what happened to partial answers, and the alternative. */
export const ServiceUnavailable: FC = () => (
  <Shell>
    <h1 className="govuk-heading-l">Sorry, the service is unavailable</h1>
    <p className="govuk-body">You will be able to use the service from 9am on Monday 7 December 2026.</p>
    <p className="govuk-body">Any answers you have already entered have been saved.</p>
    <p className="govuk-body">Phone 0300 000 0000 if you need to apply before then.</p>
  </Shell>
);
