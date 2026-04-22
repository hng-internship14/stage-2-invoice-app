import { createContext, useContext, useEffect, useState } from 'react';
import { toast } from 'sonner';
import { supabase } from '../lib/supabase';

const InvoiceContext = createContext();

export function InvoiceProvider({ children }) {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchInvoices = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('invoices')
        .select(`
          *,
          items:invoice_items(*)
        `)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setInvoices(data || []);
    } catch (err) {
      console.error('Error fetching invoices:', err);
      setError(err.message);
      toast.error('Failed to load invoices. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInvoices();
  }, []);

  const addInvoice = async (invoiceData, items) => {
    const operation = (async () => {
      const { data: invoice, error: invoiceError } = await supabase
        .from('invoices')
        .insert([invoiceData])
        .select()
        .single();

      if (invoiceError) throw invoiceError;

      const itemsWithId = items.map(item => ({
        ...item,
        invoice_pk: invoice.id
      }));

      const { error: itemsError } = await supabase
        .from('invoice_items')
        .insert(itemsWithId);

      if (itemsError) throw itemsError;

      await fetchInvoices();
      return { success: true };
    })();

    toast.promise(operation, {
      loading: 'Creating invoice...',
      success: (data) => `Invoice #${invoiceData.invoice_id} created successfully!`,
      error: (err) => `Error: ${err.message || 'Failed to create invoice'}`
    });

    try {
      return await operation;
    } catch (err) {
      console.error('Error adding invoice:', err);
      return { success: false, error: err.message };
    }
  };

  const updateInvoice = async (id, invoiceData, items) => {
    const operation = (async () => {
      const { error: invoiceError } = await supabase
        .from('invoices')
        .update(invoiceData)
        .eq('id', id);

      if (invoiceError) throw invoiceError;

      // Delete existing items and add new ones (simpler than syncing)
      await supabase.from('invoice_items').delete().eq('invoice_pk', id);

      const itemsWithId = items.map(item => ({
        ...item,
        invoice_pk: id
      }));

      const { error: itemsError } = await supabase
        .from('invoice_items')
        .insert(itemsWithId);

      if (itemsError) throw itemsError;

      await fetchInvoices();
      return { success: true };
    })();

    toast.promise(operation, {
      loading: 'Updating invoice...',
      success: `Invoice #${invoiceData.invoice_id} updated successfully!`,
      error: (err) => `Error: ${err.message || 'Failed to update invoice'}`
    });

    try {
      return await operation;
    } catch (err) {
      console.error('Error updating invoice:', err);
      return { success: false, error: err.message };
    }
  };

  const deleteInvoice = async (id, invoiceId) => {
    const operation = (async () => {
      const { error } = await supabase
        .from('invoices')
        .delete()
        .eq('id', id);

      if (error) throw error;
      setInvoices(prev => prev.filter(inv => inv.id !== id));
      return { success: true };
    })();

    toast.promise(operation, {
      loading: 'Deleting invoice...',
      success: `Invoice #${invoiceId || ''} deleted successfully!`,
      error: (err) => `Error: ${err.message || 'Failed to delete invoice'}`
    });

    try {
      return await operation;
    } catch (err) {
      console.error('Error deleting invoice:', err);
      return { success: false, error: err.message };
    }
  };

  const markAsPaid = async (id, invoiceId) => {
    const operation = (async () => {
      const { error } = await supabase
        .from('invoices')
        .update({ status: 'paid' })
        .eq('id', id);

      if (error) throw error;
      await fetchInvoices();
      return { success: true };
    })();

    toast.promise(operation, {
      loading: 'Marking as paid...',
      success: `Invoice #${invoiceId || ''} marked as paid!`,
      error: (err) => `Error: ${err.message || 'Failed to update status'}`
    });

    try {
      return await operation;
    } catch (err) {
      console.error('Error marking as paid:', err);
      return { success: false, error: err.message };
    }
  };

  return (
    <InvoiceContext.Provider value={{ 
      invoices, 
      loading, 
      error, 
      addInvoice, 
      updateInvoice, 
      deleteInvoice, 
      markAsPaid,
      refreshInvoices: fetchInvoices
    }}>
      {children}
    </InvoiceContext.Provider>
  );
}

export const useInvoices = () => useContext(InvoiceContext);
