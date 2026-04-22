import { useForm, useFieldArray } from 'react-hook-form';
import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Trash2, Plus, ChevronLeft } from 'lucide-react';
import { useInvoices } from '../../context/InvoiceContext';
import { twMerge } from 'tailwind-merge';

const schema = z.object({
  description: z.string().min(1, "Can't be empty"),
  invoiceDate: z.string().min(1, "Can't be empty"),
  paymentTerms: z.string(),
  clientName: z.string().min(1, "Can't be empty"),
  clientEmail: z.string().email('Invalid email'),
  senderAddress: z.object({
    street: z.string().min(1, "Can't be empty"),
    city: z.string().min(1, "Can't be empty"),
    postCode: z.string().min(1, "Can't be empty"),
    country: z.string().min(1, "Can't be empty"),
  }),
  clientAddress: z.object({
    street: z.string().min(1, "Can't be empty"),
    city: z.string().min(1, "Can't be empty"),
    postCode: z.string().min(1, "Can't be empty"),
    country: z.string().min(1, "Can't be empty"),
  }),
  items: z.array(z.object({
    name: z.string().min(1, "Can't be empty"),
    quantity: z.number().min(1),
    price: z.number().min(0.01),
  })).min(1, 'An item must be added'),
});

export default function InvoiceForm({ isOpen, onClose, initialData = null }) {
  const { addInvoice, updateInvoice } = useInvoices();
  
  const {
    register,
    control,
    handleSubmit,
    watch,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: initialData ? {
      ...initialData,
      invoiceDate: initialData.invoice_date || new Date().toISOString().split('T')[0],
      paymentTerms: String(initialData.payment_terms),
      items: initialData.items || []
    } : {
      invoiceDate: new Date().toISOString().split('T')[0],
      paymentTerms: '30',
      items: [{ name: '', quantity: 1, price: 0 }],
      senderAddress: {},
      clientAddress: {},
    }
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "items"
  });

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const generateInvoiceId = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const nums = '0123456789';
    let id = '';
    for (let i = 0; i < 2; i++) id += chars.charAt(Math.floor(Math.random() * chars.length));
    for (let i = 0; i < 4; i++) id += nums.charAt(Math.floor(Math.random() * nums.length));
    return id;
  };

  const onSubmit = async (data, status = 'pending') => {
    const baseDate = data.invoiceDate ? new Date(data.invoiceDate) : new Date();
    const paymentDue = new Date(baseDate);
    paymentDue.setDate(paymentDue.getDate() + (Number(data.paymentTerms) || 30));

    const invoiceData = {
      invoice_id: initialData?.invoice_id || generateInvoiceId(),
      invoice_date: data.invoiceDate || new Date().toISOString().split('T')[0],
      payment_due: paymentDue.toISOString().split('T')[0],
      description: data.description || '',
      payment_terms: Number(data.paymentTerms) || 30,
      client_name: data.clientName || '',
      client_email: data.clientEmail || '',
      status: status,
      sender_address: data.senderAddress || {},
      client_address: data.clientAddress || {},
      total: data.items?.reduce((acc, item) => acc + (item.quantity * item.price), 0) || 0,
    };

    const itemsData = (data.items || []).map(item => ({
      name: item.name || '',
      quantity: Number(item.quantity) || 0,
      price: Number(item.price) || 0,
      total: (Number(item.quantity) || 0) * (Number(item.price) || 0)
    }));

    let result;
    if (initialData) {
      result = await updateInvoice(initialData.id, invoiceData, itemsData);
    } else {
      result = await addInvoice(invoiceData, itemsData);
    }

    if (result.success) {
      onClose();
      reset();
    }
  };

  const handleSaveAsDraft = () => {
    const data = watch();
    const today = new Date().toISOString().split('T')[0];

    // Sanitize with safe defaults so partial drafts never crash the UI when loaded
    const safeData = {
      description: data.description || '',
      invoiceDate: data.invoiceDate || today,
      paymentTerms: data.paymentTerms || '30',
      clientName: data.clientName || '',
      clientEmail: data.clientEmail || '',
      senderAddress: {
        street: data.senderAddress?.street || '',
        city: data.senderAddress?.city || '',
        postCode: data.senderAddress?.postCode || '',
        country: data.senderAddress?.country || '',
      },
      clientAddress: {
        street: data.clientAddress?.street || '',
        city: data.clientAddress?.city || '',
        postCode: data.clientAddress?.postCode || '',
        country: data.clientAddress?.country || '',
      },
      items: (data.items || []).map(item => ({
        name: item.name || '',
        quantity: Number(item.quantity) || 1,
        price: Number(item.price) || 0,
      })),
    };

    onSubmit(safeData, 'draft');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[60] flex">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50" 
            onClick={onClose} 
          />
          
          <motion.div 
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="relative w-full max-w-[720px] h-full bg-white dark:bg-dark-darker overflow-y-auto overflow-x-hidden"
          >
            <div className="p-4 md:p-14 md:pl-32 pb-8">
              <button onClick={onClose} className="flex items-center gap-6 mb-8 font-bold dark:text-white md:hidden">
                <ChevronLeft size={16} className="text-primary" />
                Go back
              </button>
              
              <h2 className="text-2xl font-bold dark:text-white mb-10">
                {initialData ? (
                  <span>Edit <span className="text-gray-blueish">#</span>{initialData.invoice_id}</span>
                ) : 'New Invoice'}
              </h2>

              <form onSubmit={handleSubmit((d) => onSubmit(d, 'pending'))} className="space-y-10">
                {/* Bill From Section */}
                <section>
                  <h3 className="text-primary font-bold mb-6">Bill From</h3>
                  <div className="space-y-6">
                    <div>
                      <Label htmlFor="sender-street" error={errors.senderAddress?.street}>Street Address</Label>
                      <Input id="sender-street" {...register('senderAddress.street')} error={errors.senderAddress?.street} />
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                      <div>
                        <Label htmlFor="sender-city" error={errors.senderAddress?.city}>City</Label>
                        <Input id="sender-city" {...register('senderAddress.city')} error={errors.senderAddress?.city} />
                      </div>
                      <div>
                        <Label htmlFor="sender-postCode" error={errors.senderAddress?.postCode}>Post Code</Label>
                        <Input id="sender-postCode" {...register('senderAddress.postCode')} error={errors.senderAddress?.postCode} />
                      </div>
                      <div className="col-span-2 md:col-span-1">
                        <Label htmlFor="sender-country" error={errors.senderAddress?.country}>Country</Label>
                        <Input id="sender-country" {...register('senderAddress.country')} error={errors.senderAddress?.country} />
                      </div>
                    </div>
                  </div>
                </section>

                {/* Bill To Section */}
                <section>
                  <h3 className="text-primary font-bold mb-6">Bill To</h3>
                  <div className="space-y-6">
                    <div>
                      <Label htmlFor="client-name" error={errors.clientName}>Client's Name</Label>
                      <Input id="client-name" {...register('clientName')} error={errors.clientName} />
                    </div>
                    <div>
                      <Label htmlFor="client-email" error={errors.clientEmail}>Client's Email</Label>
                      <Input id="client-email" {...register('clientEmail')} placeholder="e.g. email@example.com" error={errors.clientEmail} />
                    </div>
                    <div>
                      <Label htmlFor="client-street" error={errors.clientAddress?.street}>Street Address</Label>
                      <Input id="client-street" {...register('clientAddress.street')} error={errors.clientAddress?.street} />
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                      <div>
                        <Label htmlFor="client-city" error={errors.clientAddress?.city}>City</Label>
                        <Input id="client-city" {...register('clientAddress.city')} error={errors.clientAddress?.city} />
                      </div>
                      <div>
                        <Label htmlFor="client-postCode" error={errors.clientAddress?.postCode}>Post Code</Label>
                        <Input id="client-postCode" {...register('clientAddress.postCode')} error={errors.clientAddress?.postCode} />
                      </div>
                      <div className="col-span-2 md:col-span-1">
                        <Label htmlFor="client-country" error={errors.clientAddress?.country}>Country</Label>
                        <Input id="client-country" {...register('clientAddress.country')} error={errors.clientAddress?.country} />
                      </div>
                    </div>
                  </div>
                </section>

                {/* Dates and Terms Div */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="invoice-date" error={errors.invoiceDate}>Invoice Date</Label>
                    <input
                      id="invoice-date"
                      type="date"
                      {...register('invoiceDate')}
                      className="w-full p-4 rounded-md border border-gray-lavender dark:border-dark bg-white dark:bg-dark text-dark-deep dark:text-white font-bold focus:border-primary outline-none transition-colors cursor-pointer"
                    />
                  </div>
                  <div>
                    <Label htmlFor="payment-terms">Payment Terms</Label>
                    <select 
                      id="payment-terms"
                      {...register('paymentTerms')}
                      className="w-full p-4 rounded-md border border-gray-lavender dark:border-dark bg-white dark:bg-dark text-dark-deep dark:text-white font-bold focus:border-primary outline-none cursor-pointer"
                    >
                      <option value="1">Net 1 Day</option>
                      <option value="7">Net 7 Days</option>
                      <option value="14">Net 14 Days</option>
                      <option value="30">Net 30 Days</option>
                    </select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="project-description" error={errors.description}>Project Description</Label>
                  <Input id="project-description" {...register('description')} placeholder="e.g. Graphic Design Service" error={errors.description} />
                </div>

                {/* Items List Section */}
                <section>
                  <h3 className="text-lg font-bold text-[#777F98] mb-4">Item List</h3>
                  <div className="space-y-4">
                    {fields.map((field, index) => (
                      <div key={field.id} className="grid grid-cols-12 gap-3 items-end md:items-center pb-8 md:pb-0 border-b border-gray-lavender/20 md:border-none">
                        <div className="col-span-12 md:col-span-4">
                          <Label htmlFor={`item-name-${index}`} className="md:hidden">Item Name</Label>
                          <Input id={`item-name-${index}`} {...register(`items.${index}.name`)} error={errors.items?.[index]?.name} />
                        </div>
                        
                        <div className="col-span-12 md:col-span-8 grid grid-cols-4 gap-3 items-center">
                          <div className="col-span-1">
                            <Label htmlFor={`item-qty-${index}`} className="md:hidden">Qty.</Label>
                            <Input 
                              id={`item-qty-${index}`}
                              type="number" 
                              className="px-2"
                              {...register(`items.${index}.quantity`, { valueAsNumber: true })} 
                              error={errors.items?.[index]?.quantity}
                            />
                          </div>
                          
                          <div className="col-span-1">
                            <Label htmlFor={`item-price-${index}`} className="md:hidden">Price</Label>
                            <Input 
                              id={`item-price-${index}`}
                              type="number" 
                              step="0.01" 
                              className="px-2"
                              {...register(`items.${index}.price`, { valueAsNumber: true })} 
                              error={errors.items?.[index]?.price}
                            />
                          </div>
                          
                          <div className="col-span-1">
                            <Label className="md:hidden">Total</Label>
                            <div className="py-3 text-gray-slate dark:text-gray-lavender font-bold text-sm">
                              {((watch(`items.${index}.quantity`) || 0) * (watch(`items.${index}.price`) || 0)).toFixed(2)}
                            </div>
                          </div>
                          
                          <div className="col-span-1 flex justify-end">
                            <button type="button" onClick={() => remove(index)} className="text-gray-slate hover:text-red-500 transition-colors p-2">
                              <Trash2 size={18} />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button 
                    type="button" 
                    onClick={() => append({ name: '', quantity: 1, price: 0 })}
                    className="w-full mt-6 py-4 rounded-full bg-light dark:bg-dark text-gray-blueish font-bold hover:bg-gray-lavender transition-colors flex items-center justify-center gap-2"
                  >
                    <Plus size={14} /> Add New Item
                  </button>
                  {errors.items?.root?.message && (
                    <p className="text-red-500 text-xs font-bold mt-4">{errors.items.root.message}</p>
                  )}
                  {errors.items?.message && (
                    <p className="text-red-500 text-xs font-bold mt-4">{errors.items.message}</p>
                  )}
                </section>

                <div className="sticky bottom-0 left-0 right-0 py-6 md:py-8 bg-white dark:bg-dark-darker flex justify-between gap-2 shadow-[0_-20px_20px_-10px_rgba(0,0,0,0.05)] md:shadow-none mt-10">
                  <div>
                    <button 
                      type="button"
                      onClick={onClose}
                      className="py-4 px-4 md:px-8 rounded-full bg-light dark:bg-dark text-gray-blueish font-bold hover:bg-gray-lavender transition-colors text-xs md:text-base"
                    >
                      Discard
                    </button>
                  </div>
                  <div className="flex gap-2">
                    {!initialData && (
                      <button 
                        type="button"
                        onClick={handleSaveAsDraft}
                        className="py-4 px-4 md:px-8 rounded-full bg-[#373B53] text-gray-lavender font-bold hover:bg-dark-deep transition-colors text-xs md:text-base whitespace-nowrap"
                      >
                        Save as Draft
                      </button>
                    )}
                    <button 
                      type="submit"
                      className="py-4 px-4 md:px-8 rounded-full bg-primary text-white font-bold hover:bg-primary-light transition-colors text-xs md:text-base whitespace-nowrap"
                    >
                      {initialData ? 'Save' : 'Save & Send'}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function Label({ children, className, error, htmlFor }) {
  return (
    <div className="flex justify-between items-center mb-2">
      <label 
        htmlFor={htmlFor}
        className={twMerge("text-gray-blueish text-sm font-medium", className, error && "text-red-500")}
      >
        {children}
      </label>
      {error && <span className="text-[10px] text-red-500 font-bold">{error.message}</span>}
    </div>
  );
}

const Input = ({ error, className, ...props }) => {
  return (
    <input 
      className={twMerge(
        "w-full p-3 md:p-4 rounded-md border border-gray-lavender dark:border-dark bg-white dark:bg-dark text-dark-deep dark:text-white font-bold focus:border-primary outline-none transition-colors",
        error && "border-red-500 focus:border-red-500",
        className
      )}
      {...props}
    />
  );
}
