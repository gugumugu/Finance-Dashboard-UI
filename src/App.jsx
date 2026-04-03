import React, { useEffect } from 'react'
import Sidebar from './components/layout/Sidebar.jsx'
import Topbar from './components/layout/Topbar.jsx'
import TransactionModal from './components/modals/TransactionModal.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import TransactionsPage from './pages/TransactionsPage.jsx'
import InsightsPage from './pages/InsightsPage.jsx'
import useStore from './store/useStore.js'

export default function App() {
  const { activePage, theme } = useStore()

  // Rehydrate theme on first load
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [])

  const PAGE_MAP = {
    dashboard:    <DashboardPage />,
    transactions: <TransactionsPage />,
    insights:     <InsightsPage />,
  }

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-[#0f1117]">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Topbar />

        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          <div className="max-w-6xl mx-auto">
            {PAGE_MAP[activePage] ?? <DashboardPage />}
          </div>
        </main>
      </div>

      <TransactionModal />
    </div>
  )
}
