import { api } from '@/lib/api-client'
import type { DashboardData } from './types'

export const dashboardApi = {
  get: (from?: string, to?: string) =>
    api.get<DashboardData>('/dashboard', { params: { from, to } }).then((r) => r.data),
}