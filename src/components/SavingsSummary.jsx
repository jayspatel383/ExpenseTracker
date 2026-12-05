import {
  AlertTriangle,
  Calendar,
  Target,
  TrendingDown,
  TrendingUp,
} from 'lucide-react'
import { formatCurrency, formatMonth } from '../utils/format'

export default function SavingsSummary({ stats, salary }) {
  if (!salary) {
    return (
      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-800 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-300">
        <div className="flex items-start gap-2">
          <AlertTriangle size={16} className="mt-0.5 shrink-0" />
          <p>Set your monthly salary above to see your expected savings and daily budget.</p>
        </div>
      </div>
    )
  }

  const over = stats.savings < 0
  const good = stats.rate >= 20

  // Stacked bar: scale to whatever is bigger — salary or actual spending
  const base = Math.max(salary, stats.fixedTotal + stats.variableSpent, 1)
  const fixedPct = (stats.fixedTotal / base) * 100
  const variablePct = (stats.variableSpent / base) * 100
  const savingsPct = stats.savings > 0 ? (stats.savings / base) * 100 : 0

  const badgeColor = over
    ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300'
    : good
    ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300'
    : 'bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300'

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {over ? <TrendingDown size={14} /> : <TrendingUp size={14} />}
            {over ? 'Overspent by' : 'Expected savings'}
            {!stats.isCurrentMonth && (
              <span className="normal-case tracking-normal text-slate-400 dark:text-slate-500">
                · {formatMonth(stats.monthKey)}
              </span>
            )}
          </div>
          <div
            className={`mt-2 text-3xl font-bold tabular-nums ${
              over
                ? 'text-rose-600 dark:text-rose-400'
                : 'text-emerald-600 dark:text-emerald-400'
            }`}
          >
            {formatCurrency(Math.abs(stats.savings))}
          </div>
        </div>
        <div className="flex flex-col items-end gap-1">
          <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${badgeColor}`}>
            {stats.rate.toFixed(1)}%
          </span>
          <span className="text-[11px] text-slate-400 dark:text-slate-500">
            {stats.committedPct.toFixed(0)}% committed
          </span>
        </div>
      </div>

      {/* Stacked bar */}
      <div className="mt-4">
        <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          <div
            className="bg-amber-400 transition-all duration-500 dark:bg-amber-500"
            style={{ width: `${fixedPct}%` }}
          />
          <div
            className="bg-rose-400 transition-all duration-500 dark:bg-rose-500"
            style={{ width: `${variablePct}%` }}
          />
          <div
            className="bg-emerald-400 transition-all duration-500 dark:bg-emerald-500"
            style={{ width: `${savingsPct}%` }}
          />
        </div>

        <div className="mt-2 flex flex-wrap justify-between gap-x-3 gap-y-1 text-[11px] text-slate-500 dark:text-slate-400">
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-amber-400" />
            Fixed{' '}
            <span className="tabular-nums">{formatCurrency(stats.fixedTotal)}</span>
          </span>
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-rose-400" />
            Variable{' '}
            <span className="tabular-nums">{formatCurrency(stats.variableSpent)}</span>
          </span>
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Savings{' '}
            <span className="tabular-nums">
              {formatCurrency(Math.max(stats.savings, 0))}
            </span>
          </span>
        </div>
      </div>

      {/* Daily budgets */}
      <div
        className={`mt-4 grid gap-3 ${
          stats.isCurrentMonth ? 'grid-cols-2' : 'grid-cols-1'
        }`}
      >
        {stats.isCurrentMonth && (
          <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800/60">
            <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
              <Target size={12} /> Daily Budget
            </div>
            <div className="mt-1 text-base font-semibold tabular-nums text-slate-900 dark:text-slate-100">
              {formatCurrency(stats.safeDaily)}
            </div>
            <div className="text-[11px] text-slate-400 dark:text-slate-500">
              {stats.daysLeft} days left
            </div>
          </div>
        )}
        <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800/60">
          <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
            <Calendar size={12} /> Avg / day
          </div>
          <div className="mt-1 text-base font-semibold tabular-nums text-slate-900 dark:text-slate-100">
            {formatCurrency(stats.baseDaily)}
          </div>
          <div className="text-[11px] text-slate-400 dark:text-slate-500">
            disposable ÷ {stats.dim} days
          </div>
        </div>
      </div>

      {over && (
        <div className="mt-3 rounded-lg bg-rose-50 px-3 py-2 text-xs text-rose-700 dark:bg-rose-950/30 dark:text-rose-300">
          Over budget by {formatCurrency(Math.abs(stats.savings))}. Reduce variable spending to recover.
        </div>
      )}
    </div>
  )
}