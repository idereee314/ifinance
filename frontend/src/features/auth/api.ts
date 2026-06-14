import { api } from '@/lib/api-client'

type AuthResponse = {
  user: { id: number; name: string; email: string; locale: string; theme: string; base_currency: string }
  token: string
}

export const authApi = {
  register: (data: { name: string; email: string; password: string; password_confirmation: string }) =>
    api.post<AuthResponse>('/auth/register', data).then((r) => r.data),
  login: (data: { email: string; password: string }) =>
    api.post<AuthResponse>('/auth/login', data).then((r) => r.data),
  logout: () => api.post('/auth/logout'),
}