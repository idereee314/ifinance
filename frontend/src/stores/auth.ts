import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type User = { id: number; name: string; email: string; locale: string; theme: string; base_currency: string }
type AuthState = {
  user: User | null
  token: string | null
  set: (user: User, token: string) => void
  clear: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      set: (user, token) => set({ user, token }),
      clear: () => set({ user: null, token: null }),
    }),
    { name: 'auth' },
  ),
)