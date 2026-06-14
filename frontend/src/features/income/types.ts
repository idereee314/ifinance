export type Income = {
  id: number
  business_id: number | null
  category_id: number | null
  title: string
  amount: number          // minor units
  currency: string
  source_type: string
  date: string
  is_recurring: boolean
  frequency: 'weekly' | 'monthly' | 'yearly' | null
  notes: string | null
}
export type IncomeInput = Omit<Income, 'id'>
export type IncomeFilters = { business_id?: number; category_id?: number; from?: string; to?: string }