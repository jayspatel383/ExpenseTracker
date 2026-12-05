import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'

export function useExpenses() {
  const [expenses, setExpenses] = useState([])

  const fetchExpenses = async () => {
    const { data, error } = await supabase
      .from('expenses')
      .select('*')
      .order('date', { ascending: false })
    if (!error) setExpenses(data || [])
  }

  useEffect(() => {
    fetchExpenses()
  }, [])

  const addExpense = async (data) => {
    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (!user) return

    const { data: inserted, error } = await supabase
      .from('expenses')
      .insert([{ ...data, user_id: user.id }])
      .select()
      .single()

    if (!error && inserted) {
      setExpenses((prev) => [inserted, ...prev])
    }
  }

  const deleteExpense = async (id) => {
    const { error } = await supabase.from('expenses').delete().eq('id', id)
    if (!error) {
      setExpenses((prev) => prev.filter((e) => e.id !== id))
    }
  }

  return { expenses, addExpense, deleteExpense }
}