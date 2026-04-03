import React from 'react'
import { Wallet, TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight } from 'lucide-react'
import useStore from '../../store/useStore.js'
import { formatCurrency } from '../../utils/formatters.js'
import clsx from 'clsx'

const cards = [
  {
    key:        'balance',
    label:      'Total Balance',
    icon:       Wallet,
    color:      'brand',
    bgLight:    'bg-brand-50',
    bgDark:     'dark:bg-brand-900/20',
    iconColor:  'text-brand-600 dark:text-brand-400',
    trend:      +12.4,
  },
  {
    key:        'income',
    label:      'Total Income',
    icon:       TrendingUp,
    color:      'emerald',
    bgLight:    'bg-emerald-50',
    bgDark:     'dark:bg-emerald-900/20',
    iconColor:  'text-emerald-600 dark:text-emerald-400',
    trend:      +8.1,
  },
  {
    key:        'expenses',
    label:      'Total Expenses',
    icon:       TrendingDown,
    color:      'rose',
    bgLight:    'bg-rose-50',
    bgDark:     'dark:bg-rose-900/20',
    iconColor:  'text-rose-500 dark:text-rose-400',
    trend:      -4.3,
  },
]

export default function SummaryCards() {
  const getSummary = useStore((s) => s.getSummary)
  const summary = getSummary()

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {cards.map(({ key, label, icon: Icon, bgLight, bgDark, iconColor, trend }, i) => {
        const value = summary[key]
        const positive = trend >= 0
        return (
          <div
            key={key}
            className="card p-5 hover:shadow-md transition-all duration-300 animate-slide-up"
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <div className="flex items-start justify-between">
              <div className={clsx('w-10 h-10 rounded-xl flex items-center justify-center', bgLight, bgDark)}>
                <Icon size={19} className={iconColor} />
              </div>
              <span className={clsx(
                'flex items-center gap-0.5 text-xs font-medium px-2 py-0.5 rounded-full',
                positive
                  ? 'text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20'
                  : 'text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-900/20'
              )}>
                {positive ? <ArrowUpRight size={11} /> : <ArrowDownRight size={11} />}
                {Math.abs(trend)}%
              </span>
            </div>

            <div className="mt-4">
              <p className="text-xs text-slate-400 dark:text-slate-500 font-medium uppercase tracking-wide">{label}</p>
              <p className="text-2xl font-bold text-slate-900 dark:text-white mt-0.5 font-mono">
                {formatCurrency(value)}
              </p>
            </div>

            <div className="mt-3 h-1 bg-slate-100 dark:bg-slate-700/60 rounded-full overflow-hidden">
              <div
                className={clsx(
                  'h-full rounded-full transition-all duration-700',
                  key === 'balance'  ? 'bg-brand-500' :
                  key === 'income'   ? 'bg-emerald-500' :
                  'bg-rose-500'
                )}
                style={{
                  width: key === 'balance'
                    ? `${Math.min((value / (summary.income || 1)) * 100, 100)}%`
                    : key === 'income'
                    ? '80%'
                    : `${Math.min((value / (summary.income || 1)) * 100, 100)}%`,
                }}
              />
            </div>
          </div>
        )
      })}
    </div>
  )
}
