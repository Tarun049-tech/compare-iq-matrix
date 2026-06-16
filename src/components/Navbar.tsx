import { useState, useEffect } from 'react';
import { CategoryIcon } from './Icon';
import { Product } from '../types';

interface NavbarProps {
  comparisonQueue: Product[];
  onOpenCompare: () => void;
  onResetCompare: () => void;
  onNavigateHome: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
}

export function Navbar({
  comparisonQueue,
  onOpenCompare,
  onResetCompare,
  onNavigateHome,
  searchQuery,
  setSearchQuery,
  darkMode,
  setDarkMode,
}: NavbarProps) {
  // Toggle Tailwind's dark class on <html>
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('compareiq_theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md transition-colors duration-300">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* LOGO */}
        <button
          onClick={onNavigateHome}
          className="flex items-center gap-2.5 group focus:outline-none"
          id="nav-logo-btn"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-md shadow-indigo-600/10 group-hover:scale-105 transition-transform duration-200">
            <CategoryIcon name="Shuffle" size={20} className="stroke-2" />
          </div>
          <div className="flex flex-col items-start leading-none">
            <span className="font-sans text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Compare<span className="text-indigo-600">IQ</span>
            </span>
            <span className="font-mono text-[9px] tracking-widest text-slate-400 uppercase">
              Decide Faster
            </span>
          </div>
        </button>

        {/* MIDDLE SEARCH BAR (Syncs with filters) */}
        <div className="hidden md:flex relative max-w-md w-full mx-8">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <CategoryIcon name="Search" className="text-slate-400 dark:text-slate-500" size={18} />
          </div>
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search products to compare..."
            className="w-full rounded-full border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 py-1.5 pl-10 pr-4 text-sm text-slate-800 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-900 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all duration-200"
            id="nav-search-input"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              <CategoryIcon name="X" size={14} />
            </button>
          )}
        </div>

        {/* ACTIONS */}
        <div className="flex items-center gap-3">
          {/* Theme Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 focus:outline-none transition-colors duration-200"
            aria-label="Toggle theme"
            id="theme-toggle-btn"
          >
            {darkMode ? (
              <CategoryIcon name="Sun" size={18} className="text-amber-400 stroke-2" />
            ) : (
              <CategoryIcon name="Moon" size={18} className="text-indigo-600 stroke-2" />
            )}
          </button>

          {/* Comparison Queue Drawer / Indicator */}
          <div className="flex items-center gap-1.5">
            {comparisonQueue.length > 0 && (
              <button
                onClick={onResetCompare}
                className="hidden sm:inline-flex text-xs text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 px-2 py-1.5 rounded-lg hover:bg-slate-150 transition-colors"
                id="reset-compare-btn"
              >
                Clear All
              </button>
            )}
            <button
              onClick={onOpenCompare}
              disabled={comparisonQueue.length < 2}
              className={`relative flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl text-sm font-semibold shadow-sm transition-all duration-200 focus:outline-none ${
                comparisonQueue.length >= 2
                  ? 'bg-indigo-600 hover:bg-indigo-500 text-white cursor-pointer active:scale-95'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-not-allowed'
              }`}
              id="compare-trigger-btn"
            >
              <CategoryIcon name="Shuffle" size={16} className={`${comparisonQueue.length >= 2 ? 'animate-pulse' : ''}`} />
              <span className="hidden sm:inline">Compare</span>
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-indigo-500 text-white dark:bg-indigo-200 dark:text-indigo-900 text-[11px] font-bold px-1 select-none">
                {comparisonQueue.length}
              </span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
