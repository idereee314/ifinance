import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { categoryApi } from './api'
import { notifyError, toast } from '@/lib/notify'
import type { CategoryInput } from './types'

export const useCategories = (type?: 'income' | 'expense') =>
  useQuery({ queryKey: ['categories', type], queryFn: () => categoryApi.list(type) })

export function useCategoryMutations() {
  const qc = useQueryClient()
  const invalidate = () => qc.invalidateQueries({ queryKey: ['categories'] })
  return {
    create: useMutation({
      mutationFn: categoryApi.create,
      onSuccess: () => { invalidate(); toast.success('Ангилал нэмэгдлээ') },
      onError: (e) => notifyError(e, 'Ангилал нэмэхэд алдаа гарлаа'),
    }),
    update: useMutation({
      mutationFn: (v: { id: number; data: CategoryInput }) => categoryApi.update(v.id, v.data),
      onSuccess: () => { invalidate(); toast.success('Ангилал шинэчлэгдлээ') },
      onError: (e) => notifyError(e, 'Шинэчлэхэд алдаа гарлаа'),
    }),
    remove: useMutation({
      mutationFn: categoryApi.remove,
      onSuccess: () => { invalidate(); toast.success('Ангилал устгагдлаа') },
      onError: (e) => notifyError(e, 'Устгахад алдаа гарлаа'),
    }),
  }
}
