import React from 'react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell,
} from 'recharts'
import {
  TrendingUp, TrendingDown, AlertCircle, Lightbulb,
  ArrowUpRight, ArrowDownRight, Trophy, Flame,
} from 'lucide-react'
import useStore from '../store/useStore.js'
import { CATEGORY_COLORS } from '../data/mockData.js'
import { lastMonthTransactions } from '../data/mockData.js'
import { formatCurrency, pctChange } from '../utils/formatters.js'
import clsx from 'clsx'

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-lg p-3">
      <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">{label}</p>
      {payload.map((p) => (
        <div key={p.dataKey} className="flex items-center gap-3 text-sm">
          <span className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
            <span className="w-2 h-2 rounded-full" style={{ background: p.fill }} />
            {p.name}
          </span>
          <span className="font-mono font-semibold text-slate-900 dark:text-white ml-auto">
            {formatCurrency(p.value, true)}
          </span>
        </div>
      ))}
    </div>
  )
}

export default function InsightsPage() {
  const { transactions, getCategoryBreakdown } = useStore()

  // Current month stats
  const currentExpenses = transactions.filter(t => t.type === 'expense')
  const currentIncome = transactions.filter(t => t.type === 'income')
  const totalExpense = currentExpenses.reduce((s, t) => s + t.amount, 0)
  const totalIncome = currentIncome.reduce((s, t) => s + t.amount, 0)

  // Last month stats
  const lastExpenses = lastMonthTransactions.filter(t => t.type === 'expense')
  const lastIncome = lastMonthTransactions.filter(t => t.type === 'income')
  const lastTotalExpense = lastExpenses.reduce((s, t) => s + t.amount, 0)
  const lastTotalIncome = lastIncome.reduce((s, t) => s + t.amount, 0)

  // Category breakdown
  const breakdown = getCategoryBreakdown()
  const topCategory = breakdown[0] || null

  // Category comparison data for chart
  const categoryMap = {}
  currentExpenses.forEach(t => { categoryMap[t.category] = (categoryMap[t.category] || 0) + t.amount })
  const lastCategoryMap = {}
  lastExpenses.forEach(t => { lastCategoryMap[t.category] = (lastCategoryMap[t.category] || 0) + t.amount })

  const comparisonData = Object.keys({ ...categoryMap, ...lastCategoryMap }).map(cat => ({
    name: cat,
    thisMonth: categoryMap[cat] || 0,
    lastMonth: lastCategoryMap[cat] || 0,
  })).sort((a, b) => b.thisMonth - a.thisMonth)

  const expensePct = pctChange(totalExpense, lastTotalExpense)
  const incomePct = pctChange(totalIncome, lastTotalIncome)

  // Generate smart insights
  const insights = []
  if (expensePct > 10) {
    insights.push({ type: 'warning', text: `You spent ${expensePct}% more this month vs last month. Review your top categories.` })
  } else if (expensePct < -5) {
    insights.push({ type: 'success', text: `Great job! You reduced spending by ${Math.abs(expensePct)}% compared to last month.` })
  }
  if (topCategory) {
    insights.push({ type: 'info', text: `${topCategory.name} is your top spending category at ${formatCurrency(topCategory.value, true)}.` })
  }
  if (totalIncome > totalExpense) {
    const saved = totalIncome - totalExpense
    const savingsRate = ((saved / totalIncome) * 100).toFixed(1)
    insights.push({ type: 'success', text: `You saved ${formatCurrency(saved, true)} this month — a ${savingsRate}% savings rate!` })
  }

  const INSIGHT_STYLES = {
    warning: { bg: 'bg-amber-50 dark:bg-amber-900/15', border: 'border-amber-200 dark:border-amber-800/40', icon: AlertCircle, iconColor: 'text-amber-500' },
    success: { bg: 'bg-emerald-50 dark:bg-emerald-900/15', border: 'border-emerald-200 dark:border-emerald-800/40', icon: Lightbulb, iconColor: 'text-emerald-500' },
    info:    { bg: 'bg-brand-50 dark:bg-brand-900/15',  border: 'border-brand-200 dark:border-brand-800/40',  icon: Flame, iconColor: 'text-brand-500' },
  }

  return (
    <div className="space-y-5 animate-fade-in">

      {/* Month comparison cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {[
          {
            title: 'Income Comparison',
            icon: TrendingUp,
            current: totalIncome,
            last: lastTotalIncome,
            pct: incomePct,
            color: 'emerald',
          },
          {
            title: 'Expense Comparison',
            icon: TrendingDown,
            current: totalExpense,
            last: lastTotalExpense,
            pct: expensePct,
            color: 'rose',
            flip: true,
          },
        ].map(({ title, icon: Icon, current, last, pct, color, flip }) => {
          const improved = flip ? Number(pct) < 0 : Number(pct) > 0
          return (
            <div key={title} className="card p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-xl bg-${color}-50 dark:bg-${color}-900/20 flex items-center justify-center`}>
                    <Icon size={16} className={`text-${color}-500`} />
                  </div>
                  <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200">{title}</h3>
                </div>
                <span className={clsx(
                  'flex items-center gap-0.5 text-xs font-medium px-2 py-0.5 rounded-full',
                  improved
                    ? 'text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20'
                    : 'text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-900/20'
                )}>
                  {Number(pct) >= 0 ? <ArrowUpRight size={11}/> : <ArrowDownRight size={11}/>}
                  {Math.abs(pct)}%
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-slate-400 mb-1">This Month</p>
                  <p className="text-xl font-bold font-mono text-slate-900 dark:text-white">
                    {formatCurrency(current, true)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-400 mb-1">Last Month</p>
                  <p className="text-xl font-bold font-mono text-slate-400 dark:text-slate-500">
                    {formatCurrency(last, true)}
                  </p>
                </div>
              </div>

              {/* Progress bars */}
              <div className="mt-4 space-y-2">
                <div>
                  <div className="flex justify-between text-xs text-slate-400 mb-1">
                    <span>This month</span>
                  </div>
                  <div className="h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full bg-${color}-500 transition-all duration-700`}
                      style={{ width: `${Math.min((current / Math.max(current, last)) * 100, 100)}%` }}
                    />
                  </div>
                </div>
                <div>
                  <div className="h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full bg-slate-300 dark:bg-slate-600 transition-all duration-700"
                      style={{ width: `${Math.min((last / Math.max(current, last)) * 100, 100)}%` }}
                    />
                  </div>
                  <span className="text-xs text-slate-400">Last month</span>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Smart Insights */}
      <div className="card p-5">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-7 h-7 rounded-lg bg-brand-50 dark:bg-brand-900/20 flex items-center justify-center">
            <Lightbulb size={14} className="text-brand-600 dark:text-brand-400" />
          </div>
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">Smart Insights</h2>
        </div>
        <div className="space-y-2.5">
          {insights.map((ins, i) => {
            const style = INSIGHT_STYLES[ins.type]
            const Icon = style.icon
            return (
              <div
                key={i}
                className={clsx(
                  'flex items-start gap-3 p-3 rounded-xl border',
                  style.bg, style.border,
                  'animate-slide-up'
                )}
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <Icon size={15} className={clsx('mt-0.5 flex-shrink-0', style.iconColor)} />
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">{ins.text}</p>
              </div>
            )
          })}
        </div>
      </div>

      {/* Top Spending Category */}
      {topCategory && (
        <div className="card p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-7 h-7 rounded-lg bg-amber-50 dark:bg-amber-900/20 flex items-center justify-center">
              <Trophy size={14} className="text-amber-500" />
            </div>
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">Top Spending Category</h2>
          </div>
          <div className="flex items-center gap-4">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0"
              style={{ background: `${CATEGORY_COLORS[topCategory.name]}22` }}
            >
              💸
            </div>
            <div>
              <p className="text-xl font-bold text-slate-900 dark:text-white">{topCategory.name}</p>
              <p className="text-sm text-slate-400 mt-0.5">
                {formatCurrency(topCategory.value)} spent this month
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Category comparison bar chart */}
      <div className="card p-5">
        <div className="mb-4">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">Category Comparison</h2>
          <p className="text-xs text-slate-400 mt-0.5">This month vs last month</p>
        </div>
        <div className="flex items-center gap-4 mb-4 text-xs text-slate-500 dark:text-slate-400">
          <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-brand-500 inline-block" /> This month</span>
          <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-slate-300 dark:bg-slate-600 inline-block" /> Last month</span>
        </div>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={comparisonData} margin={{ top: 0, right: 0, bottom: 0, left: 0 }} barGap={3}>
            <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-slate-100 dark:text-slate-800" />
            <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
            <YAxis tickFormatter={(v) => formatCurrency(v, true)} tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} width={52} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="thisMonth" name="This Month" fill="#0ea5e9" radius={[4, 4, 0, 0]} maxBarSize={32}>
              {comparisonData.map((entry) => (
                <Cell key={entry.name} fill={CATEGORY_COLORS[entry.name] || '#0ea5e9'} />
              ))}
            </Bar>
            <Bar dataKey="lastMonth" name="Last Month" fill="#cbd5e1" radius={[4, 4, 0, 0]} maxBarSize={32} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
