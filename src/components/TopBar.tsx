import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import type { TabId } from '../types/portfolio.ts';
import { ResilientImage } from './ResilientImage.tsx';

interface TopBarProps {
  brandName: string;
  avatarUrl: string;
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const NAV_ITEMS: Array<{ id: TabId; label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'work', label: 'Work' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'family', label: 'Family' },
];

export function TopBar({
  brandName,
  avatarUrl,
  activeTab,
  onSelectTab,
  theme,
  onToggleTheme,
}: TopBarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const isDark = theme === 'dark';

  const handleNav = (id: TabId) => {
    onSelectTab(id);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-30 bg-[#e9ebee]/90 dark:bg-zinc-950/90 backdrop-blur-md border-b border-zinc-300/80 dark:border-zinc-800 transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
        {/* Photo avatar left of brand name */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex items-center gap-2.5 font-serif text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-blue-400 rounded"
        >
          <span className="w-8 h-8 rounded-full overflow-hidden border border-zinc-300/90 dark:border-zinc-700 bg-[#f4f5f7] dark:bg-zinc-900 shrink-0">
            <ResilientImage
              src={avatarUrl}
              alt={`${brandName} photo avatar`}
              fallbackTitle={brandName.slice(0, 2)}
              className="w-full h-full object-cover object-top"
            />
          </span>
          <span>{brandName}</span>
        </button>

        {/* 6 concise single-line text navigation tabs */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`relative py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 dark:focus-visible:ring-blue-400 rounded ${
                  isActive
                    ? 'text-zinc-950 dark:text-zinc-50'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-[1px] h-[2px] bg-blue-700 dark:bg-blue-400"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Theme toggle & mobile menu toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-zinc-300/80 dark:border-zinc-800 bg-[#f4f5f7]/80 dark:bg-zinc-900/80 text-zinc-700 dark:text-zinc-200 hover:text-zinc-950 dark:hover:text-white hover:bg-[#f8f9fb] dark:hover:bg-zinc-800 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 dark:focus-visible:ring-blue-400"
          >
            {isDark ? (
              <Sun className="w-[18px] h-[18px] text-amber-400" />
            ) : (
              <Moon className="w-[18px] h-[18px] text-indigo-600" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden w-10 h-10 inline-flex items-center justify-center rounded-lg border border-zinc-300/80 dark:border-zinc-800 bg-[#f4f5f7]/80 dark:bg-zinc-900/80 hover:bg-[#f8f9fb] dark:hover:bg-zinc-800 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 dark:focus-visible:ring-blue-400"
          >
            {mobileOpen ? (
              <X className="w-5 h-5 text-rose-600 dark:text-rose-400" />
            ) : (
              <Menu className="w-5 h-5 text-sky-700 dark:text-sky-400" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet navigation bar */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden border-t border-zinc-300/80 dark:border-zinc-800 bg-[#f2f3f6] dark:bg-zinc-950 px-6 py-3 flex items-center gap-5 overflow-x-auto"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`py-2 text-sm font-medium whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer ${
                  isActive
                    ? 'text-zinc-950 dark:text-zinc-50 border-blue-700 dark:border-blue-400'
                    : 'text-zinc-600 dark:text-zinc-400 border-transparent hover:text-zinc-950 dark:hover:text-zinc-100'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}
