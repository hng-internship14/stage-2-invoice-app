import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

export default function MobileHeader() {
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <header className="flex h-[72px] w-full items-center justify-between bg-dark lg:hidden">
      {/* Logo Div*/}
      <div className="relative flex h-[72px] w-[72px] items-center justify-center rounded-r-[20px] bg-primary">
        <div className="relative z-10">
          <svg width="28" height="26" viewBox="0 0 28 26" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fillRule="evenodd" clipRule="evenodd" d="M14 0L28 26H0L14 0Z" fill="white"/>
          </svg>
        </div>
        <div className="absolute bottom-0 left-0 h-1/2 w-full rounded-tl-[20px] bg-primary-light/50"></div>
      </div>

      <div className="flex items-center h-full">
        {/* Theme Toggle Button */}
        <button 
          onClick={toggleTheme}
          className="flex h-full px-6 items-center justify-center transition-colors hover:text-white text-gray-blueish"
        >
          {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        <div className="h-full w-[1px] bg-[#494E6E]"></div>

        {/*My Avatar */}
        <div className="flex px-6 items-center justify-center h-full">
          <div className="h-8 w-8 overflow-hidden rounded-full border border-gray-slate">
            <img 
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" 
              alt="User" 
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
