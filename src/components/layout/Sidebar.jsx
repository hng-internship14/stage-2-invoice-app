import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

export default function Sidebar() {
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <aside className="fixed left-0 top-0 z-50 h-screen w-[103px] flex-col justify-between overflow-hidden rounded-r-[20px] bg-dark flex-col lg:flex hidden">
      {/* The Logo */}
      <div className="relative flex h-[103px] w-full items-center justify-center rounded-r-[20px] bg-primary">
        <div className="relative z-10">
          <svg width="28" height="26" viewBox="0 0 28 26" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fillRule="evenodd" clipRule="evenodd" d="M14 0L28 26H0L14 0Z" fill="white" />
          </svg>
        </div>
        <div className="absolute bottom-0 left-0 h-1/2 w-full rounded-tl-[20px] bg-primary-light/50"></div>
      </div>

      <div className="flex flex-col items-center">
        {/* Toggle Theme */}
        <button
          onClick={toggleTheme}
          className="flex h-[88px] w-full items-center justify-center transition-colors hover:text-white text-gray-blueish"
        >
          {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        <div className="h-[1px] w-full bg-[#494E6E]"></div>

        {/* My Avatar */}
        <div className="flex h-[88px] w-full items-center justify-center">
          <div className="h-10 w-10 overflow-hidden rounded-full border border-gray-slate">
            <img
              src="/bio.png"
              alt="User"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </aside>
  );
}
