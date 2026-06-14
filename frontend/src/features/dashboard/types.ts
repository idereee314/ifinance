export type BusinessSummary = {
  id: number
  name: string
  type: string
  income: number
  expenses: number
  profit: number
}

export type CashflowPoint = {
  month: string
  income: number
  expenses: number
  profit: number
}

export type DashboardData = {
  income: number
  expenses: number
  profit: number
  recurring_income: number
  businesses: BusinessSummary[]
  cashflow: CashflowPoint[]
}