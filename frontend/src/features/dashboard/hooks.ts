import { useQuery } from '@tanstack/react-query'
import { dashboardApi } from './api'

export const useDashboard = (from?: string, to?: string) =>
  useQuery({
    queryKey: ['dashboard', from, to],
    queryFn: () => dashboardApi.get(from, to),
  })