import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'

// DB row (snake_case) → app shape (camelCase)
function fromRow(row) {
  return {
    id: row.id,
    name: row.name,
    amount: Number(row.amount),
    category: row.category,
    startMonth: row.start_month,
    endMonth: row.end_month,
    active: row.active,
  }
}

// App shape (camelCase) → DB row (snake_case)
function toRow(data) {
  return {
    name: data.name,
    amount: data.amount,
    category: data.category,
    start_month: data.startMonth,
    end_month: data.endMonth ?? null,
    active: data.active ?? true,
  }
}

export function useFixedExpenses() {
  const [fixedExpenses, setFixedExpenses] = useState([])

  const fetchFixed = async () => {
    const { data, error } = await supabase
      .from('fixed_expenses')
      .select('*')
      .order('start_month', { ascending: false })

    if (error) {
      console.error('[fixed_expenses] fetch failed:', error)
      return
    }
    setFixedExpenses((data || []).map(fromRow))
  }

  useEffect(() => {
    fetchFixed()
  }, [])

  const addFixed = async (data) => {
    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (!user) {
      console.error('[fixed_expenses] no user — cannot insert')
      return
    }

    const { data: inserted, error } = await supabase
      .from('fixed_expenses')
      .insert([{ ...toRow(data), user_id: user.id }])
      .select()
      .single()

    if (error) {
      console.error('[fixed_expenses] insert failed:', error)
      return
    }
    if (inserted) {
      setFixedExpenses((prev) => [fromRow(inserted), ...prev])
    }
  }

  const deleteFixed = async (id) => {
    const { error } = await supabase.from('fixed_expenses').delete().eq('id', id)
    if (error) {
      console.error('[fixed_expenses] delete failed:', error)
      return
    }
    setFixedExpenses((prev) => prev.filter((f) => f.id !== id))
  }

  const toggleActive = async (id) => {
    const item = fixedExpenses.find((f) => f.id === id)
    if (!item) return

    const { data: updated, error } = await supabase
      .from('fixed_expenses')
      .update({ active: !item.active })
      .eq('id', id)
      .select()
      .single()

    if (error) {
      console.error('[fixed_expenses] toggle failed:', error)
      return
    }
    if (updated) {
      setFixedExpenses((prev) =>
        prev.map((f) => (f.id === id ? fromRow(updated) : f))
      )
    }
  }

  return { fixedExpenses, addFixed, deleteFixed, toggleActive }
}