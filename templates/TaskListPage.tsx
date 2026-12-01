import type { FC } from 'react';
import { TaskList } from '@not-govuk/components';
import { Shell } from './Shell';

/**
 * Task list (pattern: Complete multiple tasks). Use only for long, multi-section transactions
 * where users choose the order or return over several sessions, and only after trying to cut tasks.
 * Rules: verb-led task names, a status on every task, start with Completed and Incomplete,
 * blocked tasks are unlinked (grey), red is for errors only. Always let users edit completed tasks.
 */
export const TaskListPage: FC = () => (
  <Shell>
    <h1 className="govuk-heading-l">Apply for a grant</h1>
    <h2 className="govuk-heading-m">Application incomplete</h2>
    <p className="govuk-body">You have completed 1 of 3 sections.</p>
    <TaskList
      items={[
        { title: 'Add organisation details', href: '/organisation', status: 'Completed' },
        { title: 'Add project costs', href: '/costs', status: 'Incomplete', statusClassModifiers: 'blue' },
        { title: 'Check and send your application', status: 'Cannot start yet', statusClassModifiers: 'grey' },
      ]}
    />
  </Shell>
);

export default TaskListPage;
