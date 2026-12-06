import { Banknote, Check, Pencil, X } from 'lucide-react'
import { useState } from 'react'
import { useCurrency } from '../context/CurrencyContext'

export default function SalaryCard({ salary, onSave }) {
  const { format } = useCurrency()
  const [editing, setEditing] = useState(salary === 0)
  const [value, setValue] = useState(salary || '')

  const save = (e) => {
    e.preventDefault()
    if (!value || Number(value) < 0) return
    onSave(Number(value))
    setEditing(false)
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
        <Banknote size={14} />
        Monthly salary
      </div>

      {editing ? (
        <form onSubmit={save} className="mt-3 flex items-center gap-2">
          <input
            type="number"
            min="0"
            step="0.01"
            autoFocus
            required
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="3000"
            className="w-full max-w-[180px] rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-lg font-semibold tabular-nums text-slate-900 transition focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/30 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:focus:bg-slate-800"
          />
          <button
            type="submit"
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white transition hover:bg-blue-700"
            aria-label="Save"
          >
            <Check size={16} />
          </button>
          {salary > 0 && (
            <button
              type="button"
              onClick={() => setEditing(false)}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
              aria-label="Cancel"
            >
              <X size={16} />
            </button>
          )}
        </form>
      ) : (
        <div className="mt-2 flex items-center gap-3">
          <div className="text-3xl font-bold tabular-nums text-slate-900 dark:text-slate-100">
            {format(salary)}
          </div>
          <button
            onClick={() => {
              setValue(salary)
              setEditing(true)
            }}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
            aria-label="Edit salary"
          >
            <Pencil size={14} />
          </button>
        </div>
      )}
    </div>
  )
}