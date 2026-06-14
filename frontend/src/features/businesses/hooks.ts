import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { businessApi } from './api'
import { notifyError, toast } from '@/lib/notify'
import type { BusinessInput } from './types'

const KEY = ['businesses']

export const useBusinesses = () => useQuery({ queryKey: KEY, queryFn: businessApi.list })

export function useBusinessMutations() {
  const qc = useQueryClient()
  const invalidate = () => qc.invalidateQueries({ queryKey: KEY })
  return {
    create: useMutation({
      mutationFn: businessApi.create,
      onSuccess: () => { invalidate(); toast.success('Бизнес нэмэгдлээ') },
      onError: (e) => notifyError(e, 'Бизнес нэмэхэд алдаа гарлаа'),
    }),
    update: useMutation({
      mutationFn: (v: { id: number; data: BusinessInput }) => businessApi.update(v.id, v.data),
      onSuccess: () => { invalidate(); toast.success('Бизнес шинэчлэгдлээ') },
      onError: (e) => notifyError(e, 'Шинэчлэхэд алдаа гарлаа'),
    }),
    remove: useMutation({
      mutationFn: businessApi.remove,
      onSuccess: () => { invalidate(); toast.success('Бизнес устгагдлаа') },
      onError: (e) => notifyError(e, 'Устгахад алдаа гарлаа'),
    }),
  }
}
