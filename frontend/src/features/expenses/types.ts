export type Expense = {
  id: number
  business_id: number | null
  category_id: number | null
  title: string
  amount: number
  currency: string
  date: string
  is_recurring: boolean
  frequency: 'weekly' | 'monthly' | 'yearly' | null
  receipt_url: string | null
  notes: string | null
}
export type ExpenseFilters = { business_id?: number; category_id?: number; from?: string; to?: string }