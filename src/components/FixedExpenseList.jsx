import { Power, Repeat, Trash2 } from 'lucide-react'
import { useCurrency } from '../context/CurrencyContext'
import { formatRange } from '../utils/format'

export default function FixedExpenseList({ items, onDelete, onToggle }) {
  const { format } = useCurrency()

  if (!items.length) {
    return (
      <div className="mt-4 flex flex-col items-center justify-center gap-1 py-8 text-center">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-100 text-amber-600 dark:bg-amber-950/40 dark:text-amber-400">
          <Repeat size={16} />
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          No fixed expenses yet. Add rent, subscriptions, or insurance above.
        </p>
      </div>
    )
  }

  return (
    <ul className="mt-4 divide-y divide-slate-100 dark:divide-slate-800">
      {items.map((f) => (
        <li
          key={f.id}
          className={`group flex items-center justify-between gap-3 py-3 transition ${
            f.active ? '' : 'opacity-50'
          }`}
        >
          <div className="flex min-w-0 items-center gap-3">
            <button
              onClick={() => onToggle(f.id)}
              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md transition ${
                f.active
                  ? 'bg-amber-100 text-amber-700 hover:bg-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:hover:bg-amber-900/50'
                  : 'bg-slate-100 text-slate-400 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-500 dark:hover:bg-slate-700'
              }`}
              title={f.active ? 'Deactivate' : 'Activate'}
            >
              <Power size={13} />
            </button>
            <div className="min-w-0">
              <div className="truncate text-sm font-medium text-slate-800 dark:text-slate-200">
                {f.name}
              </div>
              <div className="text-[11px] text-slate-400 dark:text-slate-500">
                {f.category} · {formatRange(f.startMonth, f.endMonth)}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold tabular-nums text-slate-900 dark:text-slate-100">
              {format(f.amount)}
              <span className="text-xs font-normal text-slate-400">/mo</span>
            </span>
            <button
              onClick={() => onDelete(f.id)}
              className="flex h-7 w-7 items-center justify-center rounded-md text-slate-400 opacity-0 transition hover:bg-rose-50 hover:text-rose-600 group-hover:opacity-100 dark:hover:bg-rose-950/40 dark:hover:text-rose-400"
              aria-label="Delete"
            >
              <Trash2 size={14} />
            </button>
          </div>
        </li>
      ))}
    </ul>
  )
}