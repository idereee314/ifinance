import { api } from '@/lib/api-client'
import type { Expense, ExpenseFilters } from './types'

type Paginated<T> = { data: T[]; meta: { current_page: number; last_page: number; total: number } }

export const expenseApi = {
  list: (f: ExpenseFilters = {}) => api.get<Paginated<Expense>>('/expenses', { params: f }).then((r) => r.data),
  create: (fd: FormData) => api.post<{ data: Expense }>('/expenses', fd).then((r) => r.data.data),
  update: (id: number, fd: FormData) => {
    fd.append('_method', 'PUT')                 // multipart PUT spoofing
    return api.post<{ data: Expense }>(`/expenses/${id}`, fd).then((r) => r.data.data)
  },
  remove: (id: number) => api.delete(`/expenses/${id}`),
}