import React, { useState, useEffect } from 'react'
import { X, Check } from 'lucide-react'
import useStore from '../../store/useStore.js'
import { CATEGORIES } from '../../data/mockData.js'
import clsx from 'clsx'

const today = new Date().toISOString().split('T')[0]

const DEFAULT_FORM = {
  description: '',
  amount:      '',
  category:    'Food',
  type:        'expense',
  date:        today,
}

export default function TransactionModal() {
  const { modalOpen, closeModal, editingTransaction, addTransaction, updateTransaction } = useStore()
  const isEditing = !!editingTransaction

  const [form, setForm]     = useState(DEFAULT_FORM)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (editingTransaction) {
      setForm({
        description: editingTransaction.description,
        amount:      editingTransaction.amount,
        category:    editingTransaction.category,
        type:        editingTransaction.type,
        date:        editingTransaction.date,
      })
    } else {
      setForm(DEFAULT_FORM)
    }
    setErrors({})
  }, [editingTransaction, modalOpen])

  const validate = () => {
    const e = {}
    if (!form.description.trim()) e.description = 'Required'
    if (!form.amount || isNaN(form.amount) || Number(form.amount) <= 0) e.amount = 'Enter valid amount'
    if (!form.date) e.date = 'Required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = () => {
    if (!validate()) return
    const payload = { ...form, amount: Number(form.amount) }
    if (isEditing) {
      updateTransaction(editingTransaction.id, payload)
    } else {
      addTransaction(payload)
    }
    closeModal()
  }

  const set = (key, val) => {
    setForm((p) => ({ ...p, [key]: val }))
    if (errors[key]) setErrors((p) => ({ ...p, [key]: undefined }))
  }

  if (!modalOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4"
      onClick={(e) => e.target === e.currentTarget && closeModal()}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm animate-fade-in" />

      {/* Modal */}
      <div className="relative w-full max-w-md bg-white dark:bg-[#161b27] rounded-2xl shadow-2xl border border-slate-100 dark:border-slate-700/40 animate-scale-in overflow-hidden">

        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-slate-100 dark:border-slate-800">
          <div>
            <h2 className="font-bold text-slate-900 dark:text-white">
              {isEditing ? 'Edit Transaction' : 'New Transaction'}
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              {isEditing ? 'Update the details below' : 'Fill in the transaction details'}
            </p>
          </div>
          <button
            onClick={closeModal}
            className="w-8 h-8 rounded-xl flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-400"
          >
            <X size={16} />
          </button>
        </div>

        {/* Form */}
        <div className="px-6 py-5 space-y-4">

          {/* Type toggle */}
          <div className="flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1 gap-1">
            {['expense', 'income'].map((t) => (
              <button
                key={t}
                onClick={() => set('type', t)}
                className={clsx(
                  'flex-1 py-2 rounded-lg text-sm font-medium capitalize transition-all duration-200',
                  form.type === t
                    ? t === 'income'
                      ? 'bg-emerald-500 text-white shadow-sm'
                      : 'bg-rose-500 text-white shadow-sm'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                )}
              >
                {t}
              </button>
            ))}
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
              Description
            </label>
            <input
              type="text"
              className={clsx('input-field', errors.description && 'border-rose-400 focus:ring-rose-400/30 focus:border-rose-400')}
              placeholder="e.g. Grocery shopping"
              value={form.description}
              onChange={(e) => set('description', e.target.value)}
            />
            {errors.description && <p className="text-xs text-rose-500 mt-1">{errors.description}</p>}
          </div>

          {/* Amount + Date row */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
                Amount (₹)
              </label>
              <input
                type="number"
                className={clsx('input-field font-mono', errors.amount && 'border-rose-400 focus:ring-rose-400/30 focus:border-rose-400')}
                placeholder="0"
                min="1"
                value={form.amount}
                onChange={(e) => set('amount', e.target.value)}
              />
              {errors.amount && <p className="text-xs text-rose-500 mt-1">{errors.amount}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
                Date
              </label>
              <input
                type="date"
                className={clsx('input-field', errors.date && 'border-rose-400')}
                value={form.date}
                onChange={(e) => set('date', e.target.value)}
              />
            </div>
          </div>

          {/* Category */}
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
              Category
            </label>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => set('category', cat)}
                  className={clsx(
                    'px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-150',
                    form.category === cat
                      ? 'bg-brand-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 pb-6 flex gap-3">
          <button onClick={closeModal} className="btn-secondary flex-1">
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="btn-primary flex-1 flex items-center justify-center gap-2"
          >
            <Check size={14} />
            {isEditing ? 'Update' : 'Add Transaction'}
          </button>
        </div>
      </div>
    </div>
  )
}
