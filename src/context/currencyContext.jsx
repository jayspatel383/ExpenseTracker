import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'

const CurrencyContext = createContext({
  currency: 'USD',
  setCurrency: () => {},
  format: (n) => '',
})

export function CurrencyProvider({ children }) {
  const [currency, setCurrencyState] = useState('USD')

  useEffect(() => {
    let cancelled = false
    const fetchCurrency = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser()
      if (!user) return
      const { data } = await supabase
        .from('profiles')
        .select('currency')
        .eq('id', user.id)
        .single()
      if (!cancelled && data?.currency) {
        setCurrencyState(data.currency)
      }
    }
    fetchCurrency()
    return () => {
      cancelled = true
    }
  }, [])

  const setCurrency = async (code) => {
    setCurrencyState(code)
    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (!user) return
    await supabase.from('profiles').update({ currency: code }).eq('id', user.id)
  }

  const format = (n) => {
    try {
      return new Intl.NumberFormat(undefined, {
        style: 'currency',
        currency,
        maximumFractionDigits: currency === 'JPY' || currency === 'KRW' ? 0 : 2,
      }).format(Number(n) || 0)
    } catch {
      return `${currency} ${Number(n || 0).toFixed(2)}`
    }
  }

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, format }}>
      {children}
    </CurrencyContext.Provider>
  )
}

export const useCurrency = () => useContext(CurrencyContext)