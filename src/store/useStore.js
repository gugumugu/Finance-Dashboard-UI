import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { mockTransactions } from '../data/mockData.js'

let nextId = 100

const useStore = create(
  persist(
    (set, get) => ({
      // ── Transactions ────────────────────────────────────────────────
      transactions: mockTransactions,

      addTransaction: (tx) =>
        set((state) => ({
          transactions: [
            { ...tx, id: `t${++nextId}` },
            ...state.transactions,
          ],
        })),

      updateTransaction: (id, updates) =>
        set((state) => ({
          transactions: state.transactions.map((t) =>
            t.id === id ? { ...t, ...updates } : t
          ),
        })),

      deleteTransaction: (id) =>
        set((state) => ({
          transactions: state.transactions.filter((t) => t.id !== id),
        })),

      // ── Filters ─────────────────────────────────────────────────────
      filters: {
        search:   '',
        category: 'all',
        type:     'all',
        sortBy:   'date',
        sortDir:  'desc',
      },

      setFilter: (key, value) =>
        set((state) => ({
          filters: { ...state.filters, [key]: value },
        })),

      resetFilters: () =>
        set({
          filters: {
            search:   '',
            category: 'all',
            type:     'all',
            sortBy:   'date',
            sortDir:  'desc',
          },
        }),

      // ── Role ────────────────────────────────────────────────────────
      role: 'admin', // 'admin' | 'viewer'
      setRole: (role) => set({ role }),

      // ── UI State ────────────────────────────────────────────────────
      theme: 'light',
      toggleTheme: () =>
        set((state) => {
          const next = state.theme === 'light' ? 'dark' : 'light'
          if (next === 'dark') {
            document.documentElement.classList.add('dark')
          } else {
            document.documentElement.classList.remove('dark')
          }
          return { theme: next }
        }),

      activePage: 'dashboard',
      setActivePage: (page) => set({ activePage: page }),

      sidebarOpen: true,
      toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),

      modalOpen: false,
      editingTransaction: null,
      openModal: (tx = null) => set({ modalOpen: true, editingTransaction: tx }),
      closeModal: () => set({ modalOpen: false, editingTransaction: null }),

      // ── Derived helpers ─────────────────────────────────────────────
      getFilteredTransactions: () => {
        const { transactions, filters } = get()
        let result = [...transactions]

        if (filters.search) {
          const q = filters.search.toLowerCase()
          result = result.filter(
            (t) =>
              t.description.toLowerCase().includes(q) ||
              t.category.toLowerCase().includes(q)
          )
        }
        if (filters.category !== 'all') {
          result = result.filter((t) => t.category === filters.category)
        }
        if (filters.type !== 'all') {
          result = result.filter((t) => t.type === filters.type)
        }

        result.sort((a, b) => {
          let diff = 0
          if (filters.sortBy === 'date') {
            diff = new Date(a.date) - new Date(b.date)
          } else if (filters.sortBy === 'amount') {
            diff = a.amount - b.amount
          }
          return filters.sortDir === 'asc' ? diff : -diff
        })

        return result
      },

      getSummary: () => {
        const { transactions } = get()
        const income   = transactions.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0)
        const expenses = transactions.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0)
        return { income, expenses, balance: income - expenses }
      },

      getCategoryBreakdown: () => {
        const { transactions } = get()
        const map = {}
        transactions
          .filter((t) => t.type === 'expense')
          .forEach((t) => {
            map[t.category] = (map[t.category] || 0) + t.amount
          })
        return Object.entries(map)
          .map(([name, value]) => ({ name, value }))
          .sort((a, b) => b.value - a.value)
      },
    }),
    {
      name: 'finflow-store',
      partialState: (state) => ({
        transactions: state.transactions,
        theme:        state.theme,
        role:         state.role,
      }),
      onRehydrateStorage: () => (state) => {
        if (state?.theme === 'dark') {
          document.documentElement.classList.add('dark')
        }
      },
    }
  )
)

export default useStore
