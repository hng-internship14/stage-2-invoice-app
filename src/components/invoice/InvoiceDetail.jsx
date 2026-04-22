import { useState, useEffect } from 'react';
import { ChevronLeft } from 'lucide-react';
import { format } from 'date-fns';
import { useInvoices } from '../../context/InvoiceContext';
import StatusBadge from './StatusBadge';
import InvoiceForm from './InvoiceForm';

export default function InvoiceDetail({ invoice, onBack }) {
  const { deleteInvoice, markAsPaid } = useInvoices();
  const [isDeleting, setIsDeleting] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);

  const handleDelete = async () => {
    const res = await deleteInvoice(invoice.id, invoice.invoice_id);
    if (res.success) onBack();
  };

  const handleMarkAsPaid = async () => {
    await markAsPaid(invoice.id, invoice.invoice_id);
    setIsFormOpen(false);
    onBack();
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isDeleting) setIsDeleting(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isDeleting]);

  return (
    <>
      <button 
        onClick={onBack}
        className="flex items-center gap-6 mb-8 font-bold dark:text-white"
      >
        <ChevronLeft size={16} className="text-primary" />
        Go back
      </button>

      {/* Action Bar */}
      <div className="flex items-center justify-between bg-white dark:bg-dark p-4 md:p-6 rounded-lg shadow-sm mb-6">
        <div className="flex items-center justify-between w-full md:w-auto md:gap-5 gap-4">
          <span className="text-gray-slate dark:text-gray-lavender">Status</span>
          <StatusBadge status={invoice.status} />
        </div>
        
        <div className="hidden md:flex gap-2">
          <ActionButtons 
            invoice={invoice} 
            onEdit={() => setIsFormOpen(true)} 
            onDelete={() => setIsDeleting(true)} 
            onMarkAsPaid={handleMarkAsPaid} 
          />
        </div>
      </div>

      {/* Details Card */}
      <div className="bg-white dark:bg-dark p-6 md:p-12 rounded-lg shadow-sm mb-20 md:mb-0">
        <div className="flex flex-col md:flex-row justify-between gap-8 mb-8 md:mb-12">
          <div>
            <h2 className="text-lg font-bold dark:text-white mb-1">
              <span className="text-gray-blueish">#</span>{invoice.invoice_id}
            </h2>
            <p className="text-gray-slate dark:text-gray-lavender">{invoice.description}</p>
          </div>
          <div className="text-gray-slate dark:text-gray-lavender md:text-right">
            <p>{invoice.sender_address.street}</p>
            <p>{invoice.sender_address.city}</p>
            <p>{invoice.sender_address.postCode}</p>
            <p>{invoice.sender_address.country}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 mb-12">
          <div className="flex flex-col justify-between">
            <div>
              <p className="text-gray-slate dark:text-gray-lavender mb-3">Invoice Date</p>
              <p className="text-lg font-bold dark:text-white">{format(new Date(invoice.invoice_date || invoice.created_at), 'dd MMM yyyy')}</p>
            </div>
            <div>
              <p className="text-gray-slate dark:text-gray-lavender mb-3">Payment Due</p>
              <p className="text-lg font-bold dark:text-white">{format(new Date(invoice.payment_due), 'dd MMM yyyy')}</p>
            </div>
          </div>

          <div>
            <p className="text-gray-slate dark:text-gray-lavender mb-3">Bill To</p>
            <p className="text-lg font-bold dark:text-white mb-2">{invoice.client_name}</p>
            <div className="text-gray-slate dark:text-gray-lavender">
              <p>{invoice.client_address.street}</p>
              <p>{invoice.client_address.city}</p>
              <p>{invoice.client_address.postCode}</p>
              <p>{invoice.client_address.country}</p>
            </div>
          </div>

          <div className="col-span-2 md:col-span-1">
            <p className="text-gray-slate dark:text-gray-lavender mb-3">Sent to</p>
            <p className="text-lg font-bold dark:text-white break-all">{invoice.client_email}</p>
          </div>
        </div>

        {/* Items Section */}
        <div className="bg-light dark:bg-dark-purple rounded-t-lg p-6 md:p-8">
          {/* Desktop Headers */}
          <div className="hidden md:grid grid-cols-[1fr_80px_100px_100px] gap-4 text-gray-slate dark:text-gray-lavender text-xs mb-8">
            <div>Item Name</div>
            <div className="text-center">QTY.</div>
            <div className="text-right">Price</div>
            <div className="text-right">Total</div>
          </div>

          <div className="space-y-6">
            {invoice.items?.map((item, idx) => (
              <div key={idx} className="flex md:grid md:grid-cols-[1fr_80px_100px_100px] items-center justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <span className="font-bold dark:text-white text-sm md:text-base">{item.name}</span>
                  <div className="md:hidden text-gray-slate font-bold">
                    {item.quantity} x £{Number(item.price).toFixed(2)}
                  </div>
                </div>

                <div className="hidden md:block text-center text-gray-slate dark:text-gray-lavender font-bold">
                  {item.quantity}
                </div>

                <div className="hidden md:block text-right text-gray-slate dark:text-gray-lavender font-bold">
                  £{Number(item.price).toFixed(2)}
                </div>

                <div className="text-right font-bold dark:text-white">
                  £{Number(item.total).toFixed(2)}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-[#373B53] dark:bg-dark-deep rounded-b-lg p-6 md:p-8 flex items-center justify-between text-white">
          <span className="text-xs">Amount Due</span>
          <span className="text-2xl md:text-3xl font-bold">£{Number(invoice.total).toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
        </div>
      </div>

      {/* Mobile Actions */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white dark:bg-dark flex justify-center md:hidden gap-2 shadow-[0_-10px_20px_rgba(0,0,0,0.05)] border-t dark:border-dark-deep">
        <ActionButtons 
          invoice={invoice} 
          onEdit={() => setIsFormOpen(true)} 
          onDelete={() => setIsDeleting(true)} 
          onMarkAsPaid={handleMarkAsPaid} 
        />
      </div>

      {/* Delete Confirmation Modal */}
      {isDeleting && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-6" role="dialog" aria-modal="true" aria-labelledby="delete-modal-title">
          <div className="fixed inset-0 bg-black/50" onClick={() => setIsDeleting(false)} />
          <div className="relative bg-white dark:bg-dark p-8 md:p-12 rounded-lg max-w-[480px] w-full shadow-2xl">
            <h3 id="delete-modal-title" className="text-2xl font-bold dark:text-white mb-4">Confirm Deletion</h3>
            <p className="text-gray-slate dark:text-gray-lavender mb-8 leading-relaxed">
              Are you sure you want to delete invoice #{invoice.invoice_id}? This action cannot be undone.
            </p>
            <div className="flex justify-end gap-2">
              <button 
                onClick={() => setIsDeleting(false)}
                className="py-4 px-6 rounded-full bg-light text-gray-blueish font-bold hover:bg-gray-lavender transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={handleDelete}
                className="py-4 px-6 rounded-full bg-red-500 text-white font-bold hover:bg-red-400 transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Form */}
      <InvoiceForm 
        isOpen={isFormOpen} 
        onClose={() => setIsFormOpen(false)} 
        initialData={invoice}
      />
    </>
  );
}

function ActionButtons({ invoice, onEdit, onDelete, onMarkAsPaid }) {
  return (
    <>
      <button 
        onClick={onEdit}
        className="py-4 px-4 md:px-6 rounded-full bg-light text-gray-blueish font-bold hover:bg-gray-lavender transition-colors text-sm md:text-base"
      >
        Edit
      </button>
      <button 
        onClick={onDelete}
        className="py-4 px-4 md:px-6 rounded-full bg-red-500 text-white font-bold hover:bg-red-400 transition-colors text-sm md:text-base"
      >
        Delete
      </button>
      {invoice.status !== 'paid' && (
        <button 
          onClick={onMarkAsPaid}
          className="py-4 px-3 md:px-6 rounded-full bg-primary text-white font-bold hover:bg-primary-light transition-colors text-sm md:text-base whitespace-nowrap"
        >
          <span className="md:hidden">Paid</span>
          <span className="hidden md:inline">Mark as Paid</span>
        </button>
      )}
    </>
  );
}
