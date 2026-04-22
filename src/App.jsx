import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Toaster } from 'sonner';
import Sidebar from './components/layout/Sidebar';
import MobileHeader from './components/layout/MobileHeader';
import { useInvoices } from './context/InvoiceContext';
import { useTheme } from './context/ThemeContext';
import FilterDropdown from './components/invoice/FilterDropdown';
import InvoiceCard from './components/invoice/InvoiceCard';
import InvoiceForm from './components/invoice/InvoiceForm';
import InvoiceDetail from './components/invoice/InvoiceDetail';

function App() {
  const { invoices, loading } = useInvoices();
  const { isDarkMode } = useTheme();
  const [selectedFilters, setSelectedFilters] = useState([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState(null);

  const filteredInvoices = useMemo(() => {
    if (selectedFilters.length === 0) return invoices;
    return invoices.filter(inv => selectedFilters.includes(inv.status));
  }, [invoices, selectedFilters]);

  // Placeholder for Invoice Detail and Form
  if (selectedInvoice) {
    return (
      <div className="min-h-screen bg-light dark:bg-dark-darker lg:flex">
      <Sidebar />
      <MobileHeader />
      <Toaster theme={isDarkMode ? 'dark' : 'light'} richColors closeButton position="top-center" />
      <main className="flex-1 px-4 py-8 md:px-12 md:py-14 max-w-[730px] mx-auto w-full">
          <InvoiceDetail 
            invoice={selectedInvoice} 
            onBack={() => setSelectedInvoice(null)} 
          />
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-light dark:bg-dark-darker transition-colors duration-300 lg:flex">
      <Sidebar />
      <MobileHeader />
      <Toaster theme={isDarkMode ? 'dark' : 'light'} richColors closeButton position="top-center" />
      
      <main className="flex-1 px-6 py-8 md:px-12 md:py-14 lg:py-18 max-w-[730px] mx-auto w-full">
        <div className="flex justify-between items-center mb-8 md:mb-14">
          <div>
            <h1 className="text-2xl md:text-4xl font-bold text-dark-deep dark:text-white mb-1 md:mb-2 tracking-tight">Invoices</h1>
            <p className="text-gray-blueish text-sm md:text-base">
              {loading ? 'Loading...' : (
                filteredInvoices.length === 0 
                  ? 'No invoices' 
                  : (window.innerWidth < 768 
                      ? `${filteredInvoices.length} invoices` 
                      : `There are ${filteredInvoices.length} total invoices`)
              )}
            </p>
          </div>
          
          <div className="flex items-center gap-4 md:gap-10">
            <FilterDropdown 
              selectedFilters={selectedFilters} 
              onFilterChange={setSelectedFilters} 
            />
            
            <button 
              onClick={() => setIsFormOpen(true)}
              className="flex items-center gap-4 bg-primary hover:bg-primary-light transition-colors text-white font-bold py-2 pl-2 pr-4 rounded-full"
            >
              <div className="bg-white rounded-full p-2">
                <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M6.313 10.036V6.306H10.036V4.73H6.313V1H4.737V4.73H1.014V6.306H4.737V10.036H6.313Z" fill="#7C5DFA"/>
                </svg>
              </div>
              <span className="hidden md:inline">New Invoice</span>
              <span className="md:hidden">New</span>
            </button>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center mt-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        ) : filteredInvoices.length === 0 ? (
          <div className="flex flex-col items-center justify-center mt-20 md:mt-32 text-center">
            <img src="/illustration-empty.png" alt="No invoices" className="mb-10 w-[240px] md:w-[350px]" />
            <h2 className="text-xl md:text-2xl font-bold dark:text-white mb-6">There is nothing here</h2>
            <p className="text-gray-blueish max-w-[220px] text-sm md:text-base leading-relaxed">
              Create an invoice by clicking the <span className="font-bold">New Invoice</span> button and get started
            </p>
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="pb-10"
          >
            {filteredInvoices.map((invoice, index) => (
              <motion.div
                key={invoice.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <InvoiceCard 
                  invoice={invoice} 
                  onClick={setSelectedInvoice}
                />
              </motion.div>
            ))}
          </motion.div>
        )}

        <InvoiceForm 
          isOpen={isFormOpen} 
          onClose={() => setIsFormOpen(false)} 
        />
      </main>
    </div>
  );
}

export default App;
