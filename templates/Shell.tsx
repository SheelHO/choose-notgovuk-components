import type { FC, ReactNode } from 'react';
import { NotGovUKPage } from '@not-govuk/components';

/**
 * Page shell for an off-gov.uk or internal service (GenericHeader + NotGovUKPage).
 * Do NOT use this on gov.uk/[service] or [service].service.gov.uk: use GovUKPage there.
 * NotGovUKPage supplies the header, skip link, phase banner, back link, <main> and footer,
 * so do not nest it inside another shell that already has a <main>.
 */
export type ShellProps = {
  children: ReactNode;
  /** Question pages: always pass a back link. Never combine with breadcrumbs. */
  backHref?: string;
  /** Repeat-use or multi-task services only. Leave undefined for a linear transaction. */
  navigation?: { href: string; children: ReactNode }[];
};

export const Shell: FC<ShellProps> = ({ children, backHref, navigation }) => (
  <NotGovUKPage
    department="home-office"
    organisationText="Home Office"
    organisationHref="/"
    serviceName="Example service"
    serviceHref="/"
    phase="beta"
    phaseBannerContent={
      <>
        This is a new service. Help us improve it by{' '}
        <a className="govuk-link" href="/feedback">
          giving your feedback
        </a>
        .
      </>
    }
    backHref={backHref}
    navigation={navigation}
  >
    {children}
  </NotGovUKPage>
);

export default Shell;
