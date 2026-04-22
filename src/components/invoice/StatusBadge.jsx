import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export default function StatusBadge({ status }) {
  const styles = {
    paid: 'bg-status-paid/10 text-status-paid',
    pending: 'bg-status-pending/10 text-status-pending',
    draft: 'bg-status-draft/10 text-status-draft dark:bg-gray-lavender/10 dark:text-gray-lavender',
  };

  return (
    <div className={twMerge(
      'flex items-center justify-center gap-2 rounded-md py-3 px-8 font-bold capitalize w-[104px]',
      styles[status] || styles.draft
    )}>
      <span className={clsx(
        'h-2 w-2 rounded-full',
        status === 'paid' && 'bg-status-paid',
        status === 'pending' && 'bg-status-pending',
        status === 'draft' && 'bg-status-draft dark:bg-gray-lavender'
      )} />
      {status}
    </div>
  );
}
