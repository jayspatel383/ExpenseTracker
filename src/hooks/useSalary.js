import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'

export function useSalary() {
  const [salary, setSalaryState] = useState(0)

  useEffect(() => {
    const fetchSalary = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser()
      if (!user) return

      const { data, error } = await supabase
        .from('profiles')
        .select('salary')
        .eq('id', user.id)
        .single()

      if (!error && data) {
        setSalaryState(Number(data.salary) || 0)
      }
    }
    fetchSalary()
  }, [])

  const setSalary = async (value) => {
    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (!user) return

    const { error } = await supabase
      .from('profiles')
      .update({ salary: value })
      .eq('id', user.id)

    if (!error) {
      setSalaryState(value)
    }
  }

  return { salary, setSalary }
}