import { CalendarDays, Flame, Receipt, Wallet } from 'lucide-react'
import { useCurrency } from '../context/CurrencyContext'
import { currentMonth, formatMonth } from '../utils/format'

export default function SummaryCards({ expenses, fixedTotal = 0, month = '' }) {
  const { format } = useCurrency()
  const mk = month || currentMonth()

  const total = expenses.reduce((s, e) => s + e.amount, 0)
  const thisMonth = expenses
    .filter((e) => e.date.startsWith(mk))
    .reduce((s, e) => s + e.amount, 0)

  const byCat = {}
  expenses.forEach((e) => {
    byCat[e.category] = (byCat[e.category] || 0) + e.amount
  })
  const top = Object.entries(byCat).sort((a, b) => b[1] - a[1])[0]

  const cards = [
    {
      label: 'Fixed / month',
      value: format(fixedTotal),
      icon: Wallet,
      iconBg: 'bg-amber-100 text-amber-600 dark:bg-amber-950/50 dark:text-amber-400',
    },
    {
      label: month ? `Variable · ${formatMonth(mk)}` : 'Variable this month',
      value: format(thisMonth),
      icon: CalendarDays,
      iconBg: 'bg-rose-100 text-rose-600 dark:bg-rose-950/50 dark:text-rose-400',
    },
    {
      label: 'Total spent',
      value: format(total),
      icon: Receipt,
      iconBg: 'bg-blue-100 text-blue-600 dark:bg-blue-950/50 dark:text-blue-400',
    },
    {
      label: 'Top category',
      value: top ? top[0] : '—',
      sub: top ? format(top[1]) : null,
      icon: Flame,
      iconBg: 'bg-orange-100 text-orange-600 dark:bg-orange-950/50 dark:text-orange-400',
    },
  ]

  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {cards.map((c) => {
        const Icon = c.icon
        return (
          <div
            key={c.label}
            className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {c.label}
              </span>
              <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${c.iconBg}`}>
                <Icon size={16} />
              </span>
            </div>
            <div className="mt-3 text-2xl font-bold tabular-nums text-slate-900 dark:text-slate-100">
              {c.value}
            </div>
            {c.sub && (
              <div className="text-xs tabular-nums text-slate-500 dark:text-slate-400">
                {c.sub}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}