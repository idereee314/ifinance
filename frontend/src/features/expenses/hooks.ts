import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { expenseApi } from './api'
import { notifyError, toast } from '@/lib/notify'
import type { ExpenseFilters } from './types'

export const useExpenses = (filters: ExpenseFilters = {}) =>
  useQuery({ queryKey: ['expenses', filters], queryFn: () => expenseApi.list(filters) })

export function useExpenseMutations() {
  const qc = useQueryClient()
  const invalidate = () => qc.invalidateQueries({ queryKey: ['expenses'] })
  return {
    create: useMutation({
      mutationFn: expenseApi.create,
      onSuccess: () => { invalidate(); toast.success('Зарлага нэмэгдлээ') },
      onError: (e) => notifyError(e, 'Зарлага нэмэхэд алдаа гарлаа'),
    }),
    update: useMutation({
      mutationFn: (v: { id: number; data: FormData }) => expenseApi.update(v.id, v.data),
      onSuccess: () => { invalidate(); toast.success('Зарлага шинэчлэгдлээ') },
      onError: (e) => notifyError(e, 'Шинэчлэхэд алдаа гарлаа'),
    }),
    remove: useMutation({
      mutationFn: expenseApi.remove,
      onSuccess: () => { invalidate(); toast.success('Зарлага устгагдлаа') },
      onError: (e) => notifyError(e, 'Устгахад алдаа гарлаа'),
    }),
  }
}
