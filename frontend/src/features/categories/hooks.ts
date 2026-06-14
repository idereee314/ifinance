import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { categoryApi } from './api'
import type { CategoryInput } from './types'

export const useCategories = (type?: 'income' | 'expense') =>
  useQuery({ queryKey: ['categories', type], queryFn: () => categoryApi.list(type) })

export function useCategoryMutations() {
  const qc = useQueryClient()
  const invalidate = () => qc.invalidateQueries({ queryKey: ['categories'] })
  return {
    create: useMutation({ mutationFn: categoryApi.create, onSuccess: invalidate }),
    update: useMutation({ mutationFn: (v: { id: number; data: CategoryInput }) => categoryApi.update(v.id, v.data), onSuccess: invalidate }),
    remove: useMutation({ mutationFn: categoryApi.remove, onSuccess: invalidate }),
  }
}