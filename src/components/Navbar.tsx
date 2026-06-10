import React from 'react';
import { Menu, Plus, Coins } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CURRENCY_SYMBOLS } from '../utils/constants';

interface NavbarProps {
  onMenuClick: () => void;
  onQuickAddClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onMenuClick, onQuickAddClick }) => {
  const { state } = useApp();
  const symbol = CURRENCY_SYMBOLS[state.currency] || '$';

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-slate-200 bg-white/95 px-8 shadow-sm">
      {/* Mobile Toggle & App Title */}
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="icon-btn-hover flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-50 focus:outline-none lg:hidden"
          id="mobile-menu-toggle"
        >
          <Menu className="h-5 w-5" />
        </button>
        <span className="text-sm font-bold text-slate-800 hidden sm:inline-block">
          Financial Overview
        </span>
        <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-600 text-[10px] font-semibold uppercase tracking-wider">
          Updated Today
        </span>
      </div>

      {/* Quick Actions / Indicators */}
      <div className="flex items-center gap-3">
        {/* Active Currency Badge */}
        <div className="chip-hover flex items-center gap-1.5 rounded-lg bg-slate-50 border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600">
          <Coins className="h-3.5 w-3.5 text-indigo-500" />
          <span>Currency: {state.currency} ({symbol})</span>
        </div>

        {/* Quick Add Button */}
        <button
          onClick={onQuickAddClick}
          className="btn-primary-hover flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-1.5 text-xs font-medium text-white hover:bg-indigo-700"
          id="navbar-add-tx"
        >
          <Plus className="h-4 w-4" />
          <span>+ Add Transaction</span>
        </button>
      </div>
    </header>
  );
};
