export const CATEGORIES = ['Food', 'Travel', 'Shopping', 'Salary', 'Bills', 'Entertainment', 'Health', 'Investment']

export const CATEGORY_COLORS = {
  Food:          '#f97316',
  Travel:        '#8b5cf6',
  Shopping:      '#ec4899',
  Salary:        '#10b981',
  Bills:         '#ef4444',
  Entertainment: '#3b82f6',
  Health:        '#14b8a6',
  Investment:    '#f59e0b',
}

export const CATEGORY_ICONS = {
  Food:          'UtensilsCrossed',
  Travel:        'Plane',
  Shopping:      'ShoppingBag',
  Salary:        'Banknote',
  Bills:         'Receipt',
  Entertainment: 'Tv2',
  Health:        'Heart',
  Investment:    'TrendingUp',
}

export const mockTransactions = [
  { id: 't001', date: '2024-03-01', description: 'Monthly Salary Credit',        category: 'Salary',        type: 'income',  amount: 85000 },
  { id: 't002', date: '2024-03-02', description: 'Swiggy Order — Dinner',        category: 'Food',          type: 'expense', amount: 480  },
  { id: 't003', date: '2024-03-03', description: 'Electricity Bill',             category: 'Bills',         type: 'expense', amount: 1450 },
  { id: 't004', date: '2024-03-04', description: 'Amazon Shopping Haul',         category: 'Shopping',      type: 'expense', amount: 3200 },
  { id: 't005', date: '2024-03-05', description: 'BookMyShow — 2 Tickets',       category: 'Entertainment', type: 'expense', amount: 860  },
  { id: 't006', date: '2024-03-06', description: 'Ola Cab — Airport',            category: 'Travel',        type: 'expense', amount: 620  },
  { id: 't007', date: '2024-03-07', description: 'Mutual Fund SIP',              category: 'Investment',    type: 'expense', amount: 5000 },
  { id: 't008', date: '2024-03-08', description: 'Zepto Groceries',              category: 'Food',          type: 'expense', amount: 1120 },
  { id: 't009', date: '2024-03-09', description: 'Jio Mobile Recharge',         category: 'Bills',         type: 'expense', amount: 299  },
  { id: 't010', date: '2024-03-10', description: 'Freelance Design Project',     category: 'Salary',        type: 'income',  amount: 22000 },
  { id: 't011', date: '2024-03-11', description: 'Apollo Pharmacy',              category: 'Health',        type: 'expense', amount: 750  },
  { id: 't012', date: '2024-03-12', description: 'Zomato — Lunch with team',    category: 'Food',          type: 'expense', amount: 1340 },
  { id: 't013', date: '2024-03-13', description: 'Flipkart Sale — Headphones',  category: 'Shopping',      type: 'expense', amount: 2499 },
  { id: 't014', date: '2024-03-14', description: 'Netflix Annual Plan',          category: 'Entertainment', type: 'expense', amount: 1500 },
  { id: 't015', date: '2024-03-15', description: 'IndiGo — Delhi Round Trip',   category: 'Travel',        type: 'expense', amount: 8400 },
  { id: 't016', date: '2024-03-16', description: 'Society Maintenance',          category: 'Bills',         type: 'expense', amount: 2000 },
  { id: 't017', date: '2024-03-17', description: 'Gym Membership',              category: 'Health',        type: 'expense', amount: 1800 },
  { id: 't018', date: '2024-03-18', description: 'Dividend Credit — HDFC',      category: 'Investment',    type: 'income',  amount: 3400 },
  { id: 't019', date: '2024-03-19', description: 'Blinkit — Household Items',   category: 'Shopping',      type: 'expense', amount: 1800 },
  { id: 't020', date: '2024-03-20', description: 'Café Coffee Day',             category: 'Food',          type: 'expense', amount: 320  },
  { id: 't021', date: '2024-03-21', description: 'DSP Black Rock Fund',         category: 'Investment',    type: 'expense', amount: 10000},
  { id: 't022', date: '2024-03-22', description: 'Rapido Bike Rides (weekly)',  category: 'Travel',        type: 'expense', amount: 410  },
  { id: 't023', date: '2024-03-23', description: 'Udemy Course Bundle',         category: 'Entertainment', type: 'expense', amount: 499  },
  { id: 't024', date: '2024-03-24', description: 'Internet Broadband',          category: 'Bills',         type: 'expense', amount: 999  },
  { id: 't025', date: '2024-03-25', description: 'Part-time Consulting',        category: 'Salary',        type: 'income',  amount: 15000 },
  { id: 't026', date: '2024-03-26', description: 'Nykaa — Skincare',           category: 'Shopping',      type: 'expense', amount: 1650 },
  { id: 't027', date: '2024-03-27', description: 'Doctor Visit + Lab Tests',   category: 'Health',        type: 'expense', amount: 2200 },
  { id: 't028', date: '2024-03-28', description: 'Domino\'s Pizza Night',      category: 'Food',          type: 'expense', amount: 560  },
  { id: 't029', date: '2024-03-29', description: 'Spotify Premium',            category: 'Entertainment', type: 'expense', amount: 119  },
  { id: 't030', date: '2024-03-30', description: 'Ola — Weekend Goa Trip',     category: 'Travel',        type: 'expense', amount: 3600 },
]

// Last month mock data for comparison
export const lastMonthTransactions = [
  { id: 'l001', date: '2024-02-01', description: 'Monthly Salary Credit',  category: 'Salary',        type: 'income',  amount: 85000 },
  { id: 'l002', date: '2024-02-05', description: 'Food & Groceries',       category: 'Food',          type: 'expense', amount: 2800  },
  { id: 'l003', date: '2024-02-08', description: 'Bills & Utilities',      category: 'Bills',         type: 'expense', amount: 4200  },
  { id: 'l004', date: '2024-02-12', description: 'Shopping',               category: 'Shopping',      type: 'expense', amount: 6800  },
  { id: 'l005', date: '2024-02-15', description: 'Entertainment',          category: 'Entertainment', type: 'expense', amount: 2100  },
  { id: 'l006', date: '2024-02-18', description: 'Travel',                 category: 'Travel',        type: 'expense', amount: 9500  },
  { id: 'l007', date: '2024-02-22', description: 'Health',                 category: 'Health',        type: 'expense', amount: 3200  },
  { id: 'l008', date: '2024-02-25', description: 'Investment SIP',         category: 'Investment',    type: 'expense', amount: 15000 },
  { id: 'l009', date: '2024-02-20', description: 'Freelance Income',       category: 'Salary',        type: 'income',  amount: 18000 },
]

export const trendData = [
  { month: 'Oct', balance: 42000, income: 85000, expenses: 43000 },
  { month: 'Nov', balance: 55000, income: 98000, expenses: 43000 },
  { month: 'Dec', balance: 38000, income: 85000, expenses: 47000 },
  { month: 'Jan', balance: 61000, income: 107000, expenses: 46000 },
  { month: 'Feb', balance: 48000, income: 103000, expenses: 55000 },
  { month: 'Mar', balance: 72600, income: 125400, expenses: 52800 },
]
