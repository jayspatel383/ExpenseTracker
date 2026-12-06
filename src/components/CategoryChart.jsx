import { PieChart as PieIcon } from 'lucide-react'
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { useCurrency } from '../context/CurrencyContext'

const COLORS = ['#3b82f6', '#f97316', '#10b981', '#a855f7', '#ef4444', '#eab308', '#64748b']

export default function CategoryChart({ expenses }) {
  const { format } = useCurrency()

  const byCat = {}
  expenses.forEach((e) => {
    byCat[e.category] = (byCat[e.category] || 0) + e.amount
  })
  const data = Object.entries(byCat).map(([name, value]) => ({ name, value }))
  const total = data.reduce((s, d) => s + d.value, 0)

  return (
    <div className="rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3 dark:border-slate-800">
        <span className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
          By category
        </span>
        <span className="text-xs text-slate-400 dark:text-slate-500 tabular-nums">
          {format(total)}
        </span>
      </div>

      {!data.length ? (
        <div className="flex flex-col items-center justify-center gap-2 px-5 py-12 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500">
            <PieIcon size={20} />
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Add expenses to see the breakdown.
          </p>
        </div>
      ) : (
        <div className="h-72 p-3">
          <ResponsiveContainer>
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                innerRadius={55}
                outerRadius={90}
                paddingAngle={2}
                strokeWidth={0}
              >
                {data.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value) => format(value)}
                contentStyle={{
                  borderRadius: 12,
                  border: '1px solid #e2e8f0',
                  fontSize: 12,
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="-mt-3 flex flex-wrap justify-center gap-x-3 gap-y-1">
            {data.map((d, i) => (
              <div
                key={d.name}
                className="flex items-center gap-1.5 text-[11px] text-slate-600 dark:text-slate-400"
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: COLORS[i % COLORS.length] }}
                />
                {d.name}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}