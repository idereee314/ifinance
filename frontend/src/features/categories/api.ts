import { api } from '@/lib/api-client'
import type { Category, CategoryInput } from './types'

export const categoryApi = {
  list: (type?: 'income' | 'expense') =>
    api.get<{ data: Category[] }>('/categories', { params: { type } }).then((r) => r.data.data),
  create: (d: CategoryInput) => api.post<{ data: Category }>('/categories', d).then((r) => r.data.data),
  update: (id: number, d: CategoryInput) => api.put<{ data: Category }>(`/categories/${id}`, d).then((r) => r.data.data),
  remove: (id: number) => api.delete(`/categories/${id}`),
}