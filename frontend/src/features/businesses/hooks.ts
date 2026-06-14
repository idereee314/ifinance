import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { businessApi } from './api'
import type { BusinessInput } from './types'

const KEY = ['businesses']

export const useBusinesses = () => useQuery({ queryKey: KEY, queryFn: businessApi.list })

export function useBusinessMutations() {
  const qc = useQueryClient()
  const invalidate = () => qc.invalidateQueries({ queryKey: KEY })
  return {
    create: useMutation({ mutationFn: businessApi.create, onSuccess: invalidate }),
    update: useMutation({ mutationFn: (v: { id: number; data: BusinessInput }) => businessApi.update(v.id, v.data), onSuccess: invalidate }),
    remove: useMutation({ mutationFn: businessApi.remove, onSuccess: invalidate }),
  }
}