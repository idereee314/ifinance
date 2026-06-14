import { api } from '@/lib/api-client'
import type { Business, BusinessInput } from './types'

export const businessApi = {
  list: () => api.get<{ data: Business[] }>('/businesses').then((r) => r.data.data),
  create: (d: BusinessInput) => api.post<{ data: Business }>('/businesses', d).then((r) => r.data.data),
  update: (id: number, d: BusinessInput) => api.put<{ data: Business }>(`/businesses/${id}`, d).then((r) => r.data.data),
  remove: (id: number) => api.delete(`/businesses/${id}`),
}