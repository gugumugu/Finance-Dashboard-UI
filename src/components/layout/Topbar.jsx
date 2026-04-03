import React from 'react'
import { Menu, Sun, Moon, Shield, Eye, Plus, Bell } from 'lucide-react'
import useStore from '../../store/useStore.js'
import clsx from 'clsx'

const PAGE_TITLES = {
  dashboard:    'Dashboard Overview',
  transactions: 'Transactions',
  insights:     'Insights & Analytics',
}

export default function Topbar() {
  const { theme, toggleTheme, role, setRole, toggleSidebar, activePage, openModal } = useStore()
  const isAdmin = role === 'admin'

  return (
    <header className="sticky top-0 z-10 h-16 flex items-center justify-between px-4 lg:px-6 bg-white/80 dark:bg-[#0f1117]/80 backdrop-blur-md border-b border-slate-100 dark:border-slate-800/60">
      {/* Left */}
      <div className="flex items-center gap-3">
        <button
          onClick={toggleSidebar}
          className="lg:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <Menu size={18} className="text-slate-600 dark:text-slate-300" />
        </button>
        <div>
          <h1 className="text-base font-bold text-slate-900 dark:text-white leading-tight">
            {PAGE_TITLES[activePage]}
          </h1>
          <p className="text-xs text-slate-400 dark:text-slate-500 hidden sm:block">
            March 2024
          </p>
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-2">

        {/* Role Toggle */}
        <div className="hidden sm:flex items-center gap-1 bg-slate-100 dark:bg-slate-800 rounded-xl p-1">
          <button
            onClick={() => setRole('viewer')}
            className={clsx(
              'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200',
              !isAdmin
                ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
            )}
          >
            <Eye size={13} />
            Viewer
          </button>
          <button
            onClick={() => setRole('admin')}
            className={clsx(
              'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200',
              isAdmin
                ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
            )}
          >
            <Shield size={13} />
            Admin
          </button>
        </div>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-500 dark:text-slate-400"
          aria-label="Toggle theme"
        >
          {theme === 'light'
            ? <Moon size={17} />
            : <Sun size={17} />
          }
        </button>

        {/* Notification Bell */}
        <button className="relative p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-500 dark:text-slate-400">
          <Bell size={17} />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-brand-500" />
        </button>

        {/* Add Transaction (Admin only) */}
        {isAdmin && (
          <button
            onClick={() => openModal()}
            className="flex items-center gap-1.5 bg-brand-600 hover:bg-brand-700 text-white px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200 active:scale-95 shadow-sm shadow-brand-600/25 ml-1"
          >
            <Plus size={15} strokeWidth={2.5} />
            <span className="hidden sm:inline">Add</span>
          </button>
        )}

        {/* Avatar */}
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-400 to-brand-700 flex items-center justify-center text-white text-xs font-bold ml-1 flex-shrink-0">
          {isAdmin ? 'A' : 'V'}
        </div>
      </div>
    </header>
  )
}
