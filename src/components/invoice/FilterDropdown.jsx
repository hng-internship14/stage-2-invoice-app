import { useState, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import { clsx } from 'clsx';

export default function FilterDropdown({ selectedFilters, onFilterChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const statuses = ['draft', 'pending', 'paid'];

  const toggleFilter = (status) => {
    if (selectedFilters.includes(status)) {
      onFilterChange(selectedFilters.filter(f => f !== status));
    } else {
      onFilterChange([...selectedFilters, status]);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-4 py-2 font-bold text-dark-deep dark:text-white"
      >
        <span>Filter <span className="hidden md:inline">by status</span></span>
        <ChevronDown size={16} className={clsx('text-primary transition-transform', isOpen && 'rotate-180')} />
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)} />
          <div className="absolute top-12 left-1/2 -translate-x-1/2 md:translate-x-0 md:left-auto md:right-0 z-20 w-48 bg-white dark:bg-dark-purple shadow-xl rounded-lg p-6">
            <div className="flex flex-col gap-4">
              {statuses.map((status) => (
                <label key={status} className="flex items-center gap-3 cursor-pointer group">
                  <div className="relative flex items-center justify-center">
                    <input 
                      type="checkbox"
                      className="peer appearance-none h-4 w-4 rounded-[2px] bg-gray-lavender dark:bg-dark border border-transparent checked:bg-primary hover:border-primary transition-all cursor-pointer"
                      checked={selectedFilters.includes(status)}
                      onChange={() => toggleFilter(status)}
                    />
                    <svg 
                      className="absolute w-2 h-2 text-white pointer-events-none hidden peer-checked:block"
                      fill="none" viewBox="0 0 10 8" xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M1.5 4.5L3.83333 6.83333L8.5 1.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <span className="font-bold capitalize dark:text-white">{status}</span>
                </label>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
