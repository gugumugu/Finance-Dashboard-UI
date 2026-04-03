import React from 'react'
import useStore from '../../store/useStore.js'
import { CATEGORY_COLORS, CATEGORY_ICONS } from '../../data/mockData.js'
import { formatCurrency, formatDateShort } from '../../utils/formatters.js'
import {
  UtensilsCrossed, Plane, ShoppingBag, Banknote,
  Receipt, Tv2, Heart, TrendingUp, ArrowRight,
} from 'lucide-react'
import clsx from 'clsx'

const ICON_MAP = {
  UtensilsCrossed, Plane, ShoppingBag, Banknote,
  Receipt, Tv2, Heart, TrendingUp,
}

export default function RecentTransactions() {
  const { transactions, setActivePage } = useStore()
  const recent = transactions.slice(0, 6)

  return (
    <div className="card p-5 animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">Recent Activity</h2>
          <p className="text-xs text-slate-400 mt-0.5">Latest transactions</p>
        </div>
        <button
          onClick={() => setActivePage('transactions')}
          className="flex items-center gap-1 text-xs text-brand-600 dark:text-brand-400 hover:text-brand-700 font-medium transition-colors"
        >
          View all <ArrowRight size={12} />
        </button>
      </div>

      {recent.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="space-y-1">
          {recent.map((tx, i) => {
            const IconName = CATEGORY_ICONS[tx.category]
            const Icon = ICON_MAP[IconName] || Banknote
            const color = CATEGORY_COLORS[tx.category] || '#94a3b8'
            const isIncome = tx.type === 'income'

            return (
              <div
                key={tx.id}
                className="flex items-center gap-3 p-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-default group animate-slide-up"
                style={{ animationDelay: `${i * 40}ms` }}
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: `${color}18` }}
                >
                  <Icon size={14} style={{ color }} />
                </div>

                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-slate-800 dark:text-slate-200 truncate">
                    {tx.description}
                  </p>
                  <p className="text-xs text-slate-400 dark:text-slate-500">
                    {formatDateShort(tx.date)} · {tx.category}
                  </p>
                </div>

                <span className={clsx(
                  'text-sm font-semibold font-mono flex-shrink-0',
                  isIncome ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-700 dark:text-slate-300'
                )}>
                  {isIncome ? '+' : '-'}{formatCurrency(tx.amount, true)}
                </span>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

function EmptyState() {
  return (
    <div className="py-10 text-center">
      <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto mb-3">
        <Receipt size={20} className="text-slate-400" />
      </div>
      <p className="text-sm font-medium text-slate-600 dark:text-slate-400">No transactions yet</p>
      <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">Add your first transaction to get started.</p>
    </div>
  )
}
