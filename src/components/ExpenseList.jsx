import { Receipt, Trash2 } from 'lucide-react'
import { useCurrency } from '../context/CurrencyContext'

const CATEGORY_COLORS = {
  Food: 'bg-orange-100 text-orange-700 dark:bg-orange-950/50 dark:text-orange-300',
  Transport: 'bg-blue-100 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300',
  Bills: 'bg-violet-100 text-violet-700 dark:bg-violet-950/50 dark:text-violet-300',
  Shopping: 'bg-pink-100 text-pink-700 dark:bg-pink-950/50 dark:text-pink-300',
  Entertainment: 'bg-fuchsia-100 text-fuchsia-700 dark:bg-fuchsia-950/50 dark:text-fuchsia-300',
  Health: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300',
  Other: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
}

export default function ExpenseList({ items, onDelete }) {
  const { format } = useCurrency()

  return (
    <div className="rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3 dark:border-slate-800">
        <span className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
          Recent expenses
        </span>
        <span className="text-xs text-slate-400 dark:text-slate-500 tabular-nums">
          {items.length} item{items.length !== 1 ? 's' : ''}
        </span>
      </div>

      {!items.length ? (
        <div className="flex flex-col items-center justify-center gap-2 px-5 py-12 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500">
            <Receipt size={20} />
          </div>
          <p className="text-sm font-medium text-slate-700 dark:text-slate-300">No expenses yet</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Add your first expense above to get started.
          </p>
        </div>
      ) : (
        <ul className="divide-y divide-slate-100 dark:divide-slate-800">
          {items.map((e) => (
            <li
              key={e.id}
              className="group flex items-center justify-between gap-3 px-5 py-3 transition hover:bg-slate-50 dark:hover:bg-slate-800/50"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span
                  className={`shrink-0 rounded-md px-2 py-1 text-[11px] font-semibold ${
                    CATEGORY_COLORS[e.category] || CATEGORY_COLORS.Other
                  }`}
                >
                  {e.category}
                </span>
                <div className="min-w-0">
                  <div className="truncate text-sm text-slate-700 dark:text-slate-200">
                    {e.note || '—'}
                  </div>
                  <div className="text-[11px] text-slate-400 dark:text-slate-500">
                    {e.date}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                  {format(e.amount)}
                </span>
                <button
                  onClick={() => onDelete(e.id)}
                  className="flex h-7 w-7 items-center justify-center rounded-md text-slate-400 opacity-0 transition hover:bg-rose-50 hover:text-rose-600 group-hover:opacity-100 dark:hover:bg-rose-950/40 dark:hover:text-rose-400"
                  aria-label="Delete"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}