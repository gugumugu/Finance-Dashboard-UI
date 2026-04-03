import React, { useState } from 'react'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Sector } from 'recharts'
import useStore from '../../store/useStore.js'
import { CATEGORY_COLORS } from '../../data/mockData.js'
import { formatCurrency } from '../../utils/formatters.js'

const renderActiveShape = (props) => {
  const {
    cx, cy, innerRadius, outerRadius, startAngle, endAngle,
    fill, payload, percent, value,
  } = props

  return (
    <g>
      <text x={cx} y={cy - 10} dy={8} textAnchor="middle" fill={fill} className="text-sm font-bold">
        {payload.name}
      </text>
      <text x={cx} y={cy + 14} textAnchor="middle" fill="#94a3b8" fontSize={11}>
        {(percent * 100).toFixed(1)}%
      </text>
      <Sector cx={cx} cy={cy} innerRadius={innerRadius} outerRadius={outerRadius + 6}
        startAngle={startAngle} endAngle={endAngle} fill={fill} />
      <Sector cx={cx} cy={cy} innerRadius={outerRadius + 10} outerRadius={outerRadius + 12}
        startAngle={startAngle} endAngle={endAngle} fill={fill} />
    </g>
  )
}

export default function CategoryPieChart() {
  const getCategoryBreakdown = useStore((s) => s.getCategoryBreakdown)
  const data = getCategoryBreakdown()
  const [activeIndex, setActiveIndex] = useState(0)
  const total = data.reduce((s, d) => s + d.value, 0)

  return (
    <div className="card p-5 animate-fade-in">
      <div className="mb-4">
        <h2 className="text-sm font-bold text-slate-900 dark:text-white">Spending Breakdown</h2>
        <p className="text-xs text-slate-400 mt-0.5">By category</p>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-4">
        <div className="w-full sm:w-44 flex-shrink-0">
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie
                activeIndex={activeIndex}
                activeShape={renderActiveShape}
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={75}
                dataKey="value"
                onMouseEnter={(_, idx) => setActiveIndex(idx)}
              >
                {data.map((entry) => (
                  <Cell
                    key={entry.name}
                    fill={CATEGORY_COLORS[entry.name] || '#94a3b8'}
                  />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="flex-1 w-full space-y-2">
          {data.slice(0, 6).map((item) => {
            const pct = ((item.value / total) * 100).toFixed(1)
            const color = CATEGORY_COLORS[item.name] || '#94a3b8'
            return (
              <div key={item.name} className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: color }} />
                <span className="text-xs text-slate-500 dark:text-slate-400 flex-1 truncate">{item.name}</span>
                <span className="text-xs font-mono font-medium text-slate-900 dark:text-white">
                  {formatCurrency(item.value, true)}
                </span>
                <div className="w-16 h-1.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${pct}%`, background: color }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
