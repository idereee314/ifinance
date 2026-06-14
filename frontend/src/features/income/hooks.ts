import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { incomeApi } from './api'
import { notifyError, toast } from '@/lib/notify'
import type { IncomeInput, IncomeFilters } from './types'

export const useIncome = (filters: IncomeFilters = {}) =>
  useQuery({ queryKey: ['income', filters], queryFn: () => incomeApi.list(filters) })

export function useIncomeMutations() {
  const qc = useQueryClient()
  const invalidate = () => qc.invalidateQueries({ queryKey: ['income'] })
  return {
    create: useMutation({
      mutationFn: incomeApi.create,
      onSuccess: () => { invalidate(); toast.success('Орлого нэмэгдлээ') },
      onError: (e) => notifyError(e, 'Орлого нэмэхэд алдаа гарлаа'),
    }),
    update: useMutation({
      mutationFn: (v: { id: number; data: IncomeInput }) => incomeApi.update(v.id, v.data),
      onSuccess: () => { invalidate(); toast.success('Орлого шинэчлэгдлээ') },
      onError: (e) => notifyError(e, 'Шинэчлэхэд алдаа гарлаа'),
    }),
    remove: useMutation({
      mutationFn: incomeApi.remove,
      onSuccess: () => { invalidate(); toast.success('Орлого устгагдлаа') },
      onError: (e) => notifyError(e, 'Устгахад алдаа гарлаа'),
    }),
  }
}
