export function monthKey(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
}

export function daysInMonth(date = new Date()) {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
}

export function computeStats(salary, fixedExpenses, expenses, selectedMonth = null) {
  const now = new Date()
  const currentMk = monthKey(now)
  const mk = selectedMonth || currentMk
  const isCurrentMonth = mk === currentMk

  // 1. Fixed expenses active for THIS month (started on or before it)
  const activeFixed = fixedExpenses.filter((f) => f.active && f.startMonth <= mk)
  const fixedTotal = activeFixed.reduce((s, f) => s + f.amount, 0)

  // 2. Variable expenses logged in THIS month only
  const monthExpenses = expenses.filter((e) => e.date.startsWith(mk))
  const variableSpent = monthExpenses.reduce((s, e) => s + e.amount, 0)

  // 3. salary − fixed = disposable; disposable − variable = savings
  const disposable = salary - fixedTotal
  const savings = disposable - variableSpent
  const rate = salary > 0 ? (savings / salary) * 100 : 0

  // 4. Days math (only meaningful for the current month)
  const [y, m] = mk.split('-').map(Number)
  const dim = new Date(y, m, 0).getDate()
  const today = isCurrentMonth ? now.getDate() : dim
  const daysLeft = Math.max(dim - today, 0)

  const safeDaily =
    isCurrentMonth && daysLeft > 0 ? Math.max(savings, 0) / daysLeft : 0
  const baseDaily = dim > 0 ? disposable / dim : 0

  return {
    fixedTotal,
    variableSpent,
    disposable,
    savings,
    rate,
    daysLeft,
    safeDaily,
    baseDaily,
    dim,
    monthExpenses,
    activeFixed,
    committedPct: salary > 0 ? (fixedTotal / salary) * 100 : 0,
    isCurrentMonth,
    monthKey: mk,
  }
}