export const formatCurrency = (n) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(n)

export const currentMonth = () => {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
}

const MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
]

export function formatMonth(mk) {
  if (!mk) return ''
  const [y, m] = mk.split('-')
  return `${MONTHS[Number(m) - 1]} ${y}`
}

export function formatRange(startMonth, endMonth) {
  if (!startMonth) return ''
  if (!endMonth) return `from ${formatMonth(startMonth)}`
  if (startMonth === endMonth) return formatMonth(startMonth)
  return `${formatMonth(startMonth)} – ${formatMonth(endMonth)}`
}