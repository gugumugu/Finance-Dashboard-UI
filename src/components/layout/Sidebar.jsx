import React from 'react'
import {
  LayoutDashboard, ArrowLeftRight, Lightbulb,
  ChevronLeft, ChevronRight, Zap,
} from 'lucide-react'
import useStore from '../../store/useStore.js'
import clsx from 'clsx'

const NAV_ITEMS = [
  { id: 'dashboard',    label: 'Overview',      icon: LayoutDashboard },
  { id: 'transactions', label: 'Transactions',  icon: ArrowLeftRight   },
  { id: 'insights',     label: 'Insights',      icon: Lightbulb        },
]

export default function Sidebar() {
  const { activePage, setActivePage, sidebarOpen, toggleSidebar } = useStore()

  return (
    <>
      {/* Mobile backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/40 backdrop-blur-sm lg:hidden"
          onClick={toggleSidebar}
        />
      )}

      <aside
        className={clsx(
          'fixed top-0 left-0 h-full z-30 flex flex-col',
          'bg-white dark:bg-[#0d1117] border-r border-slate-100 dark:border-slate-800/60',
          'transition-all duration-300 ease-in-out',
          sidebarOpen ? 'w-60' : 'w-[68px]',
          'lg:relative lg:z-auto'
        )}
      >
        {/* Logo */}
        <div className={clsx(
          'flex items-center gap-3 px-4 h-16 border-b border-slate-100 dark:border-slate-800/60',
          !sidebarOpen && 'justify-center px-0'
        )}>
          <div className="w-8 h-8 rounded-xl bg-brand-600 flex items-center justify-center shadow-lg shadow-brand-600/30 flex-shrink-0">
            <Zap size={16} className="text-white" strokeWidth={2.5} />
          </div>
          {sidebarOpen && (
            <span className="font-bold text-lg text-slate-900 dark:text-white tracking-tight">
              FinFlow
            </span>
          )}
        </div>

        {/* Nav */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto sidebar-scroll">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const active = activePage === id
            return (
              <button
                key={id}
                onClick={() => setActivePage(id)}
                className={clsx(
                  'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200',
                  !sidebarOpen && 'justify-center px-0',
                  active
                    ? 'bg-brand-50 dark:bg-brand-900/20 text-brand-600 dark:text-brand-400'
                    : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white'
                )}
                title={!sidebarOpen ? label : undefined}
              >
                <Icon
                  size={18}
                  strokeWidth={active ? 2.5 : 2}
                  className={clsx(
                    'flex-shrink-0',
                    active ? 'text-brand-600 dark:text-brand-400' : ''
                  )}
                />
                {sidebarOpen && <span>{label}</span>}
                {active && sidebarOpen && (
                  <span className="ml-auto w-1.5 h-1.5 rounded-full bg-brand-500" />
                )}
              </button>
            )
          })}
        </nav>

        {/* Collapse toggle */}
        <div className="p-3 border-t border-slate-100 dark:border-slate-800/60">
          <button
            onClick={toggleSidebar}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-sm text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-all duration-200"
            title={sidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
          >
            {sidebarOpen
              ? <><ChevronLeft size={16} /><span>Collapse</span></>
              : <ChevronRight size={16} />
            }
          </button>
        </div>
      </aside>
    </>
  )
}
