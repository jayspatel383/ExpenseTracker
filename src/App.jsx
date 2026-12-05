import { Receipt, Repeat, Search } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import AuthScreen from './components/AuthScreen'
import CategoryChart from './components/CategoryChart'
import ExpenseForm from './components/ExpenseForm'
import ExpenseList from './components/ExpenseList'
import FixedExpenseForm from './components/FixedExpenseForm'
import FixedExpenseList from './components/FixedExpenseList'
import Header from './components/Header'
import SalaryCard from './components/SalaryCard'
import SavingsSummary from './components/SavingsSummary'
import SummaryCards from './components/SummaryCards'
import { useExpenses } from './hooks/useExpenses'
import { useFixedExpenses } from './hooks/useFixedExpenses'
import { useSalary } from './hooks/useSalary'
import { useTheme } from './hooks/useTheme'
import { supabase } from './lib/supabaseClient'
import { CATEGORIES } from './utils/categories'
import { computeStats } from './utils/savings'

export default function App() {
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Listen first, so we catch the SIGNED_IN event that fires after a magic-link redirect
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
      setLoading(false)
    })

    // Then fetch the current session (covers page reload with existing token)
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
      setLoading(false)
    })

    return () => subscription.unsubscribe()
  }, [])

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 text-sm text-slate-500 dark:bg-slate-950 dark:text-slate-400">
        Loading…
      </div>
    )
  }

  if (!session) {
    return <AuthScreen />
  }

  return <MainApp session={session} />
}

function MainApp({ session }) {
  const { expenses, addExpense, deleteExpense } = useExpenses()
  const { fixedExpenses, addFixed, deleteFixed, toggleActive } =
  useFixedExpenses()
  const { salary, setSalary } = useSalary()
  const { theme, toggle } = useTheme()

  const [month, setMonth] = useState('')
  const [category, setCategory] = useState('')

  const stats = useMemo(
    () => computeStats(salary, fixedExpenses, expenses, month || null),
    [salary, fixedExpenses, expenses, month]
  )

  const filtered = expenses.filter((e) => {
    const okMonth = !month || e.date.startsWith(month)
    const okCat = !category || e.category === category
    return okMonth && okCat
  })

  const handleSignOut = async () => {
    await supabase.auth.signOut()
  }

  const inputCls =
    'rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100'

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Header
        theme={theme}
        onToggleTheme={toggle}
        onSignOut={handleSignOut}
        userEmail={session.user.email}
      />

      <main className="mx-auto max-w-6xl space-y-4 px-4 py-6 md:px-8">
        {/* Row 1: Salary + Savings */}
        <div className="grid gap-4 md:grid-cols-2">
          <SalaryCard salary={salary} onSave={setSalary} />
          <SavingsSummary stats={stats} salary={salary} />
        </div>

        {/* Row 2: Summary cards */}
        <SummaryCards
          expenses={expenses}
          fixedTotal={stats.fixedTotal}
          month={month}
        />

        {/* Row 3: Fixed expenses */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-amber-600 dark:text-amber-400">
              <Repeat size={14} /> Fixed monthly expenses
            </div>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Recurring costs — deducted from every month from the start month onward.
            </p>
          </div>

          <FixedExpenseForm onAdd={addFixed} />
          <FixedExpenseList
            items={fixedExpenses}
            onDelete={deleteFixed}
            onToggle={toggleActive}
          />
        </section>

        {/* Row 4: Add variable expense */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            <Receipt size={14} /> Add expense (this month)
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            One-off spend for the current month.
          </p>
          <div className="mt-3">
            <ExpenseForm onAdd={addExpense} bare />
          </div>
        </section>

        {/* Row 5: Filters */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            <Search size={13} /> Filters
          </div>
          <input
            type="month"
            value={month}
            onChange={(e) => setMonth(e.target.value)}
            className={inputCls}
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className={`${inputCls} cursor-pointer`}
          >
            <option value="">All categories</option>
            {CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
          {(month || category) && (
            <button
              onClick={() => {
                setMonth('')
                setCategory('')
              }}
              className="text-xs text-blue-600 hover:underline dark:text-blue-400"
            >
              Clear
            </button>
          )}
        </div>

        {/* Row 6: List + chart */}
        <div className="grid gap-4 md:grid-cols-2">
          <ExpenseList items={filtered} onDelete={deleteExpense} />
          <CategoryChart expenses={filtered} />
        </div>
      </main>

      <footer className="mx-auto max-w-6xl px-4 pb-8 pt-2 text-center text-[11px] text-slate-400 dark:text-slate-500 md:px-8">
        Built with React · Supabase
      </footer>
    </div>
  )
}