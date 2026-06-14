import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { expenseApi } from './api'
import type { ExpenseFilters } from './types'

export const useExpenses = (filters: ExpenseFilters = {}) =>
  useQuery({ queryKey: ['expenses', filters], queryFn: () => expenseApi.list(filters) })

export function useExpenseMutations() {
  const qc = useQueryClient()
  const invalidate = () => qc.invalidateQueries({ queryKey: ['expenses'] })
  return {
    create: useMutation({ mutationFn: expenseApi.create, onSuccess: invalidate }),
    update: useMutation({ mutationFn: (v: { id: number; data: FormData }) => expenseApi.update(v.id, v.data), onSuccess: invalidate }),
    remove: useMutation({ mutationFn: expenseApi.remove, onSuccess: invalidate }),
  }
}