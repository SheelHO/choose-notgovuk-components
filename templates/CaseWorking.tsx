import type { FC } from 'react';
import { Button, Pagination, Radios, SummaryList, Table, Tag, Textarea } from '@not-govuk/components';
import { Shell } from './Shell';

/**
 * Staff case-working screens (shape: case work or dashboard, internal service).
 * Rules: one thing per page does NOT apply to every page here. Show the information needed for a
 * decision in one place, support fast return to the list, keep navigation predictable, and use a
 * real <table> with a caption, scoped headers and right-aligned numbers only for comparing data.
 * Status uses Tag (not interactive, not colour alone: the text carries the meaning).
 * Test with real staff, realistic data, and assistive technology. Staff services are assessed too.
 */
const nav = [
  { href: '/cases', children: 'Cases' },
  { href: '/search', children: 'Search' },
];

export const CaseList: FC = () => (
  <Shell navigation={nav}>
    <h1 className="govuk-heading-l">Cases awaiting review</h1>
    <Table
      caption="Cases awaiting review"
      keys={['ref', 'applicant', 'received', 'status']}
      headings={{ ref: 'Reference', applicant: 'Applicant', received: 'Received', status: 'Status' }}
      data={[
        {
          ref: <a className="govuk-link" href="/cases/HDJ2123F">HDJ2123F</a>,
          applicant: 'Sarah Philips',
          received: '27 November 2026',
          status: <Tag classModifiers="blue">New</Tag>,
        },
        {
          ref: <a className="govuk-link" href="/cases/KLM4410B">KLM4410B</a>,
          applicant: 'Amir Khan',
          received: '26 November 2026',
          status: <Tag classModifiers="yellow">More information needed</Tag>,
        },
      ]}
    />
    <Pagination currentPage={1} totalPages={5} />
  </Shell>
);

/** Case detail and decision on one page, so the caseworker sees all facts when deciding. */
export const CaseDecision: FC = () => (
  <Shell backHref="/cases" navigation={nav}>
    <span className="govuk-caption-l">Case HDJ2123F</span>
    <h1 className="govuk-heading-l">Sarah Philips</h1>

    <SummaryList
      items={[
        { name: 'Date received', children: '27 November 2026' },
        { name: 'Event date', children: '27 March 2027' },
        { name: 'Status', children: <Tag classModifiers="blue">New</Tag> },
      ]}
    />

    <form method="post" noValidate>
      <Radios
        name="decision"
        label="What is your decision?"
        labelClassModifiers="m"
        options={[
          { value: 'approve', label: 'Approve' },
          { value: 'refuse', label: 'Refuse' },
          { value: 'more-information', label: 'Ask for more information' },
        ]}
      />
      <Textarea name="reason" label="Reason for your decision" hint="This is saved to the case record." />
      <Button type="submit">Save decision</Button>
    </form>
  </Shell>
);
