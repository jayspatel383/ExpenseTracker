import { Plus } from 'lucide-react'
import { useState } from 'react'
import { CATEGORIES } from '../utils/categories'

export default function ExpenseForm({ onAdd, bare = false }) {
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState(CATEGORIES[0])
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10))
  const [note, setNote] = useState('')

  const submit = (e) => {
    e.preventDefault()
    if (!amount || Number(amount) <= 0) return
    onAdd({ amount: Number(amount), category, date, note: note.trim() })
    setAmount('')
    setNote('')
  }

  const inputCls =
    'rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/30 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:bg-slate-800'

  return (
    <form
      onSubmit={submit}
      className={
        bare
          ? ''
          : 'rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900'
      }
    >
      {!bare && (
        <div className="mb-3 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
          Add expense
        </div>
      )}

      <div className="flex flex-wrap items-end gap-2">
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
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className={inputCls}
        />
        <input
          placeholder="Note (optional)"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          className={`${inputCls} min-w-[160px] flex-1`}
        />
        <button
          type="submit"
          className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700 active:scale-[0.98]"
        >
          <Plus size={16} /> Add
        </button>
      </div>
    </form>
  )
}