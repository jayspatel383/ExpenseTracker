import { LogOut, Moon, Sun, Wallet } from 'lucide-react'
import { useCurrency } from '../context/CurrencyContext'
import { CURRENCIES } from '../utils/currencies'

export default function Header({ theme, onToggleTheme, onSignOut, userEmail }) {
  const { currency, setCurrency } = useCurrency()

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/70 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/70">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 md:px-8">
        <div className="flex min-w-0 items-center gap-2">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm">
            <Wallet size={18} />
          </div>
          <div className="min-w-0">
            <h1 className="truncate text-sm font-semibold tracking-tight text-slate-900 dark:text-slate-100">
              Expense Tracker
            </h1>
            <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
              Budget smarter, save more
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {userEmail && (
            <span
              className="hidden max-w-[180px] truncate rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600 sm:inline dark:bg-slate-800 dark:text-slate-300"
              title={userEmail}
            >
              {userEmail}
            </span>
          )}

          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className="h-9 cursor-pointer rounded-lg border border-slate-200 bg-white px-2 text-xs font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            aria-label="Currency"
            title="Currency"
          >
            {CURRENCIES.map((c) => (
              <option key={c.code} value={c.code}>
                {c.code}
              </option>
            ))}
          </select>

          {onSignOut && (
            <button
              onClick={onSignOut}
              className="flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-600 transition hover:bg-slate-50 hover:text-rose-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-rose-400"
              aria-label="Sign out"
              title="Sign out"
            >
              <LogOut size={14} />
              <span className="hidden sm:inline">Sign out</span>
            </button>
          )}

          <button
            onClick={onToggleTheme}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>
      </div>
    </header>
  )
}