import { format } from 'date-fns';
import { ChevronRight } from 'lucide-react';
import StatusBadge from './StatusBadge';

export default function InvoiceCard({ invoice, onClick }) {
  const { invoice_id, payment_due, client_name, total, status } = invoice;

  return (
    <div 
      onClick={() => onClick(invoice)}
      className="group bg-white dark:bg-dark p-6 md:py-4 md:px-8 rounded-lg shadow-sm border border-transparent hover:border-primary transition-all cursor-pointer mb-4 flex flex-col md:grid md:grid-cols-[80px_150px_1fr_130px_20px] items-center gap-4 md:gap-4"
    >
      {/* Mobile Layout */}
      <div className="flex md:hidden w-full justify-between items-center">
        <div className="flex flex-col gap-2">
          <span className="font-bold text-dark-deep dark:text-white">
            <span className="text-gray-blueish">#</span>{invoice_id}
          </span>
          <span className="text-gray-slate dark:text-gray-lavender text-sm">
            Due {format(new Date(payment_due), 'dd MMM yyyy')}
          </span>
          <span className="text-lg font-bold text-dark-deep dark:text-white">
            £{Number(total).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </span>
        </div>
        <StatusBadge status={status} />
      </div>

      {/* Desktop Grid Structure */}
      <div className="hidden md:contents">
        <div className="flex justify-between items-center w-full md:w-auto">
          <span className="font-bold text-dark-deep dark:text-white shrink-0">
            <span className="text-gray-blueish">#</span>{invoice_id}
          </span>
        </div>

        <span className="text-gray-slate dark:text-gray-lavender hidden md:block">
          Due {format(new Date(payment_due), 'dd MMM yyyy')}
        </span>

        <span className="text-lg md:text-xl font-bold text-dark-deep dark:text-white hidden md:block md:justify-self-end md:pr-4">
          £{Number(total).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </span>

        <div className="hidden md:block">
          <StatusBadge status={status} />
        </div>

        <ChevronRight className="hidden md:block text-primary md:justify-self-end" size={16} />
      </div>
    </div>
  );
}
