import { api } from '@/lib/api-client'
import type { Income, IncomeInput, IncomeFilters } from './types'

type Paginated<T> = { data: T[]; meta: { current_page: number; last_page: number; total: number } }

export const incomeApi = {
  list: (f: IncomeFilters = {}) => api.get<Paginated<Income>>('/income', { params: f }).then((r) => r.data),
  create: (d: IncomeInput) => api.post<{ data: Income }>('/income', d).then((r) => r.data.data),
  update: (id: number, d: IncomeInput) => api.put<{ data: Income }>(`/income/${id}`, d).then((r) => r.data.data),
  remove: (id: number) => api.delete(`/income/${id}`),
}