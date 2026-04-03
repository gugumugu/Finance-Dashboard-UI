import React from 'react'
import SummaryCards from '../components/ui/SummaryCards.jsx'
import TrendChart from '../components/charts/TrendChart.jsx'
import CategoryPieChart from '../components/charts/CategoryPieChart.jsx'
import RecentTransactions from '../components/ui/RecentTransactions.jsx'

export default function DashboardPage() {
  return (
    <div className="space-y-5">
      <SummaryCards />

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
        <div className="lg:col-span-3">
          <TrendChart />
        </div>
        <div className="lg:col-span-2">
          <CategoryPieChart />
        </div>
      </div>

      <RecentTransactions />
    </div>
  )
}
