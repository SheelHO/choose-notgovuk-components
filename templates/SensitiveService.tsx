import { useEffect, useRef } from 'react';
import type { FC, ReactNode } from 'react';
import { Button, Panel } from '@not-govuk/components';
import { ExitThisPage as ExitThisPageScript } from 'govuk-frontend';
import { Shell } from './Shell';

/**
 * Sensitive services (pattern: Exit a page quickly + Interruption page + Safety content page).
 * Use when someone seeing the screen could put the user at risk (domestic abuse, stalking, whistleblowing).
 *
 * NotGovUK v0.19.5 has NO Exit this page component, and its stylesheet has no exit-this-page styles.
 * This template uses the govuk-frontend package (a dependency of NotGovUK) for both:
 *   Sass:  @import 'govuk-frontend/dist/govuk/components/exit-this-page/index';   (add to your Sass entry)
 *   JS:    ExitThisPage from 'govuk-frontend'  (adds the Shift x3 shortcut and the "Exit this page" overlay)
 * Record this as a deviation. Exit this page gives partial protection only: it does not erase history.
 * The page needs the class govuk-frontend-supported on <body> for the script to start.
 * Seen in Chrome at 320px wide: the script adds a role=status span after the full-width button, which adds 1px of
 * sideways scroll. Add this to your Sass:  .govuk-exit-this-page { overflow-x: clip; }
 */
export const EXIT_URL = 'https://www.bbc.co.uk/weather'; // a neutral, fast, non-sensitive page. Do not use a search engine.

export const ExitThisPage: FC<{ href?: string }> = ({ href = EXIT_URL }) => {
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);
  useEffect(() => {
    if (ref.current && !started.current) {
      started.current = true;
      new ExitThisPageScript(ref.current);
    }
  }, []);
  return (
    <div ref={ref} className="govuk-exit-this-page" data-module="govuk-exit-this-page">
      <a
        href={href}
        role="button"
        draggable={false}
        className="govuk-button govuk-button--warning govuk-exit-this-page__button govuk-js-exit-this-page-button"
        data-module="govuk-button"
        rel="nofollow noreferrer"
      >
        <span className="govuk-visually-hidden">Emergency</span> Exit this page
      </a>
    </div>
  );
};

/**
 * Every page of a sensitive service goes in this shell, including error and timeout pages.
 * The Design System asks for the component directly after the skip link, before the header.
 * NotGovUKPage has no slot there, so this puts it at the top of <main>. Record that as a deviation, or
 * compose your own shell if research shows users miss it.
 */
export const SensitiveShell: FC<{ children: ReactNode; backHref?: string }> = ({ children, backHref }) => (
  <Shell backHref={backHref}>
    <ExitThisPage />
    {children}
  </Shell>
);

/** Shown once, before the first page that has Exit this page. Explains how to leave and its limits. */
export const InterruptionPage: FC<{ continueHref: string; safetyHref: string }> = ({ continueHref, safetyHref }) => (
  <Shell>
    <Panel title="You can leave this service quickly at any time">
      Every page has an Exit this page button at the top.
    </Panel>
    <p className="govuk-body">Press the button, or press the Shift key 3 times, to leave straight away. We will take you to a different website.</p>
    <p className="govuk-body">Leaving this way does not delete your browsing history. Read <a className="govuk-link" href={safetyHref}>how to stay safe online</a> first if someone could check your device.</p>
    <Button href={continueHref}>Continue</Button>
  </Shell>
);

/** Safety content page: plain, specific, no jargon. Replace the placeholders with advice agreed with a specialist charity. */
export const SafetyPage: FC = () => (
  <SensitiveShell>
    <h1 className="govuk-heading-l">How to stay safe online</h1>
    <p className="govuk-body">Exit this page does not delete your browsing history. Someone who uses your device could still see that you visited this service.</p>
    <h2 className="govuk-heading-m">Ways to lower the risk</h2>
    <ul className="govuk-list govuk-list--bullet">
      <li>use a private browsing window</li>
      <li>use a device that someone else cannot access, such as at a library</li>
      <li>delete your browsing history after you leave (see your browser's help)</li>
    </ul>
    <h2 className="govuk-heading-m">If you are in immediate danger</h2>
    <p className="govuk-body">Call 999. If you cannot speak, call 999 and press 55 when prompted.</p>
    <h2 className="govuk-heading-m">Get support</h2>
    <p className="govuk-body">Phone 0000 000 0000, every day, 24 hours. Calls are free. The number does not show on most phone bills.</p>
  </SensitiveShell>
);
