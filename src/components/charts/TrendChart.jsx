import React, { useState } from 'react'
import {
  ResponsiveContainer, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
} from 'recharts'
import { trendData } from '../../data/mockData.js'
import { formatCurrency } from '../../utils/formatters.js'
import clsx from 'clsx'

const METRICS = [
  { key: 'balance',  label: 'Balance',  color: '#0ea5e9' },
  { key: 'income',   label: 'Income',   color: '#10b981' },
  { key: 'expenses', label: 'Expenses', color: '#f43f5e' },
]

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-lg p-3 min-w-[160px]">
      <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">{label} 2024</p>
      {payload.map((p) => (
        <div key={p.dataKey} className="flex items-center justify-between gap-4 text-sm">
          <span className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300 capitalize">
            <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
            {p.name}
          </span>
          <span className="font-semibold font-mono text-slate-900 dark:text-white">
            {formatCurrency(p.value, true)}
          </span>
        </div>
      ))}
    </div>
  )
}

export default function TrendChart() {
  const [active, setActive] = useState(['balance', 'income', 'expenses'])

  const toggle = (key) => {
    setActive((prev) =>
      prev.includes(key)
        ? prev.length > 1 ? prev.filter((k) => k !== key) : prev
        : [...prev, key]
    )
  }

  return (
    <div className="card p-5 animate-fade-in">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">Balance Trend</h2>
          <p className="text-xs text-slate-400 mt-0.5">Last 6 months</p>
        </div>
        <div className="flex items-center gap-2">
          {METRICS.map(({ key, label, color }) => (
            <button
              key={key}
              onClick={() => toggle(key)}
              className={clsx(
                'flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium transition-all duration-200',
                active.includes(key)
                  ? 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200'
                  : 'text-slate-400 dark:text-slate-500'
              )}
            >
              <span
                className="w-2 h-2 rounded-full transition-opacity"
                style={{ background: color, opacity: active.includes(key) ? 1 : 0.3 }}
              />
              {label}
            </button>
          ))}
        </div>
      </div>

      <ResponsiveContainer width="100%" height={230}>
        <AreaChart data={trendData} margin={{ top: 5, right: 5, bottom: 0, left: 0 }}>
          <defs>
            {METRICS.map(({ key, color }) => (
              <linearGradient key={key} id={`grad-${key}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor={color} stopOpacity={0.15} />
                <stop offset="95%" stopColor={color} stopOpacity={0} />
              </linearGradient>
            ))}
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-slate-100 dark:text-slate-800" />
          <XAxis
            dataKey="month"
            tick={{ fontSize: 11, fill: 'currentColor', className: 'text-slate-400' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tickFormatter={(v) => formatCurrency(v, true)}
            tick={{ fontSize: 10, fill: 'currentColor', className: 'text-slate-400' }}
            axisLine={false}
            tickLine={false}
            width={55}
          />
          <Tooltip content={<CustomTooltip />} />
          {METRICS.map(({ key, color }) =>
            active.includes(key) ? (
              <Area
                key={key}
                type="monotone"
                dataKey={key}
                name={key.charAt(0).toUpperCase() + key.slice(1)}
                stroke={color}
                strokeWidth={2}
                fill={`url(#grad-${key})`}
                dot={{ fill: color, strokeWidth: 0, r: 3 }}
                activeDot={{ r: 5, strokeWidth: 2, stroke: '#fff' }}
              />
            ) : null
          )}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
