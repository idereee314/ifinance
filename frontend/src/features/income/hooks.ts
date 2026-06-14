import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { incomeApi } from './api'
import type { IncomeInput, IncomeFilters } from './types'

export const useIncome = (filters: IncomeFilters = {}) =>
  useQuery({ queryKey: ['income', filters], queryFn: () => incomeApi.list(filters) })

export function useIncomeMutations() {
  const qc = useQueryClient()
  const invalidate = () => qc.invalidateQueries({ queryKey: ['income'] })
  return {
    create: useMutation({ mutationFn: incomeApi.create, onSuccess: invalidate }),
    update: useMutation({ mutationFn: (v: { id: number; data: IncomeInput }) => incomeApi.update(v.id, v.data), onSuccess: invalidate }),
    remove: useMutation({ mutationFn: incomeApi.remove, onSuccess: invalidate }),
  }
}