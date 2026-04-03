import React, { useState } from 'react'
import {
  Search, SlidersHorizontal, ArrowUpDown, ArrowUp, ArrowDown,
  Pencil, Trash2, X, UtensilsCrossed, Plane, ShoppingBag,
  Banknote, Receipt, Tv2, Heart, TrendingUp, Filter,
} from 'lucide-react'
import useStore from '../store/useStore.js'
import { CATEGORIES, CATEGORY_COLORS, CATEGORY_ICONS } from '../data/mockData.js'
import { formatCurrency, formatDate } from '../utils/formatters.js'
import clsx from 'clsx'

const ICON_MAP = {
  UtensilsCrossed, Plane, ShoppingBag, Banknote,
  Receipt, Tv2, Heart, TrendingUp,
}

export default function TransactionsPage() {
  const {
    filters, setFilter, resetFilters,
    getFilteredTransactions, deleteTransaction,
    openModal, role,
  } = useStore()

  const transactions = getFilteredTransactions()
  const isAdmin = role === 'admin'
  const [showFilters, setShowFilters] = useState(false)

  const toggleSort = (col) => {
    if (filters.sortBy === col) {
      setFilter('sortDir', filters.sortDir === 'asc' ? 'desc' : 'asc')
    } else {
      setFilter('sortBy', col)
      setFilter('sortDir', 'desc')
    }
  }

  const SortIcon = ({ col }) => {
    if (filters.sortBy !== col) return <ArrowUpDown size={13} className="text-slate-300 dark:text-slate-600" />
    return filters.sortDir === 'asc'
      ? <ArrowUp size={13} className="text-brand-500" />
      : <ArrowDown size={13} className="text-brand-500" />
  }

  const activeFiltersCount = [
    filters.category !== 'all',
    filters.type !== 'all',
    filters.search !== '',
  ].filter(Boolean).length

  return (
    <div className="space-y-4 animate-fade-in">

      {/* Toolbar */}
      <div className="card p-4">
        <div className="flex flex-wrap items-center gap-3">
          {/* Search */}
          <div className="relative flex-1 min-w-[200px]">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              className="input-field pl-9 h-9 text-xs"
              placeholder="Search transactions..."
              value={filters.search}
              onChange={(e) => setFilter('search', e.target.value)}
            />
            {filters.search && (
              <button
                onClick={() => setFilter('search', '')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X size={13} />
              </button>
            )}
          </div>

          {/* Filter toggle */}
          <button
            onClick={() => setShowFilters((p) => !p)}
            className={clsx(
              'flex items-center gap-1.5 px-3 h-9 rounded-xl text-xs font-medium transition-all',
              showFilters
                ? 'bg-brand-600 text-white'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            )}
          >
            <SlidersHorizontal size={13} />
            Filters
            {activeFiltersCount > 0 && (
              <span className={clsx(
                'w-4 h-4 rounded-full text-xs flex items-center justify-center',
                showFilters ? 'bg-white text-brand-600' : 'bg-brand-500 text-white'
              )}>
                {activeFiltersCount}
              </span>
            )}
          </button>

          {activeFiltersCount > 0 && (
            <button
              onClick={resetFilters}
              className="text-xs text-rose-500 hover:text-rose-600 font-medium flex items-center gap-1"
            >
              <X size={12} /> Clear all
            </button>
          )}
        </div>

        {/* Expanded filters */}
        {showFilters && (
          <div className="flex flex-wrap gap-3 mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 animate-slide-up">
            {/* Type */}
            <div className="flex items-center gap-1 bg-slate-50 dark:bg-slate-800/60 rounded-xl p-1">
              {['all', 'income', 'expense'].map((t) => (
                <button
                  key={t}
                  onClick={() => setFilter('type', t)}
                  className={clsx(
                    'px-3 py-1 rounded-lg text-xs font-medium capitalize transition-all',
                    filters.type === t
                      ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                      : 'text-slate-500 dark:text-slate-400'
                  )}
                >
                  {t === 'all' ? 'All Types' : t}
                </button>
              ))}
            </div>

            {/* Category */}
            <select
              value={filters.category}
              onChange={(e) => setFilter('category', e.target.value)}
              className="input-field h-9 text-xs w-auto pr-8"
            >
              <option value="all">All Categories</option>
              {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        )}
      </div>

      {/* Stats bar */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Showing',  value: `${transactions.length} records`, color: 'text-slate-900 dark:text-white' },
          { label: 'Income',   value: formatCurrency(transactions.filter(t=>t.type==='income').reduce((s,t)=>s+t.amount,0), true), color: 'text-emerald-600 dark:text-emerald-400' },
          { label: 'Expenses', value: formatCurrency(transactions.filter(t=>t.type==='expense').reduce((s,t)=>s+t.amount,0), true), color: 'text-rose-500 dark:text-rose-400' },
        ].map(({ label, value, color }) => (
          <div key={label} className="card px-4 py-3">
            <p className="text-xs text-slate-400 dark:text-slate-500">{label}</p>
            <p className={clsx('text-sm font-bold font-mono mt-0.5', color)}>{value}</p>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        {/* Table header */}
        <div className="hidden md:grid grid-cols-[1fr_1.8fr_1fr_1fr_auto] gap-4 px-5 py-3 bg-slate-50 dark:bg-slate-800/40 border-b border-slate-100 dark:border-slate-800 text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wide">
          <button
            onClick={() => toggleSort('date')}
            className="flex items-center gap-1 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
          >
            Date <SortIcon col="date" />
          </button>
          <span>Description</span>
          <span>Category</span>
          <button
            onClick={() => toggleSort('amount')}
            className="flex items-center gap-1 hover:text-slate-600 dark:hover:text-slate-300 transition-colors justify-end"
          >
            Amount <SortIcon col="amount" />
          </button>
          {isAdmin && <span />}
        </div>

        {/* Rows */}
        {transactions.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="divide-y divide-slate-50 dark:divide-slate-800/60">
            {transactions.map((tx, i) => {
              const IconName = CATEGORY_ICONS[tx.category]
              const Icon = ICON_MAP[IconName] || Banknote
              const color = CATEGORY_COLORS[tx.category] || '#94a3b8'
              const isIncome = tx.type === 'income'

              return (
                <div
                  key={tx.id}
                  className="grid grid-cols-[auto_1fr_auto] md:grid-cols-[1fr_1.8fr_1fr_1fr_auto] gap-3 md:gap-4 items-center px-5 py-3.5 hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors group animate-slide-up"
                  style={{ animationDelay: `${Math.min(i * 25, 300)}ms` }}
                >
                  {/* Date */}
                  <div className="hidden md:block">
                    <p className="text-xs font-medium text-slate-700 dark:text-slate-300">{formatDate(tx.date)}</p>
                  </div>

                  {/* Description */}
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: `${color}18` }}
                    >
                      <Icon size={13} style={{ color }} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-slate-800 dark:text-slate-200 truncate">
                        {tx.description}
                      </p>
                      <p className="text-xs text-slate-400 md:hidden">{formatDate(tx.date)}</p>
                    </div>
                  </div>

                  {/* Category */}
                  <div className="hidden md:flex items-center">
                    <span
                      className="badge text-xs"
                      style={{ background: `${color}18`, color }}
                    >
                      {tx.category}
                    </span>
                  </div>

                  {/* Amount */}
                  <div className="text-right">
                    <p className={clsx(
                      'text-sm font-semibold font-mono',
                      isIncome
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-slate-700 dark:text-slate-300'
                    )}>
                      {isIncome ? '+' : '-'}{formatCurrency(tx.amount, true)}
                    </p>
                    <span className={clsx(
                      'text-xs capitalize md:hidden',
                      isIncome ? 'text-emerald-500' : 'text-rose-400'
                    )}>
                      {tx.type}
                    </span>
                  </div>

                  {/* Admin actions */}
                  {isAdmin && (
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => openModal(tx)}
                        className="p-1.5 rounded-lg hover:bg-brand-50 dark:hover:bg-brand-900/20 text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
                        title="Edit"
                      >
                        <Pencil size={13} />
                      </button>
                      <button
                        onClick={() => deleteTransaction(tx.id)}
                        className="p-1.5 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-900/20 text-slate-400 hover:text-rose-500 transition-colors"
                        title="Delete"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

function EmptyState() {
  return (
    <div className="py-16 text-center">
      <div className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto mb-4">
        <Filter size={22} className="text-slate-400" />
      </div>
      <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">No transactions found</p>
      <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">Try adjusting your search or filters</p>
    </div>
  )
}
