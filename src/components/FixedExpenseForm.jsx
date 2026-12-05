import { Plus } from 'lucide-react'
import { useState } from 'react'
import { CATEGORIES } from '../utils/categories'
import { monthKey } from '../utils/savings'

export default function FixedExpenseForm({ onAdd }) {
  const [name, setName] = useState('')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState('Bills')
  const [startMonth, setStartMonth] = useState(monthKey())

  const submit = (e) => {
    e.preventDefault()
    if (!name.trim() || !amount || Number(amount) <= 0) return
    onAdd({
      name: name.trim(),
      amount: Number(amount),
      category,
      startMonth,
      active: true,
    })
    setName('')
    setAmount('')
  }

  const inputCls =
    'rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/30 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:bg-slate-800'

  return (
    <form onSubmit={submit} className="mt-4">
      <div className="flex flex-wrap items-end gap-2">
        <input
          placeholder="Rent, Insurance, Netflix…"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className={`${inputCls} min-w-[180px] flex-1`}
        />
        <input
          type="number"
          min="0"
          step="0.01"
          placeholder="0.00"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
          className={`${inputCls} w-28 tabular-nums`}
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className={`${inputCls} cursor-pointer`}
        >
          {CATEGORIES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <input
          type="month"
          value={startMonth}
          onChange={(e) => setStartMonth(e.target.value)}
          className={inputCls}
        />
        <button
          type="submit"
          className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-amber-600 active:scale-[0.98]"
        >
          <Plus size={16} /> Add
        </button>
      </div>
    </form>
  )
}