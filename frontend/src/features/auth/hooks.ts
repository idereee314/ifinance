import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { authApi } from './api'
import { useAuthStore } from '@/stores/auth'
import { notifyError, toast } from '@/lib/notify'

export function useLogin() {
  const { set } = useAuthStore()
  const navigate = useNavigate()
  return useMutation({
    mutationFn: authApi.login,
    onSuccess: (data) => { set(data.user, data.token); toast.success(`Тавтай морил, ${data.user.name}`); navigate('/dashboard') },
    onError: (e) => notifyError(e, 'И-мэйл эсвэл нууц үг буруу байна'),
  })
}

export function useRegister() {
  const { set } = useAuthStore()
  const navigate = useNavigate()
  return useMutation({
    mutationFn: authApi.register,
    onSuccess: (data) => { set(data.user, data.token); toast.success('Бүртгэл амжилттай үүслээ'); navigate('/dashboard') },
    onError: (e) => notifyError(e, 'Бүртгүүлэхэд алдаа гарлаа'),
  })
}

export function useLogout() {
  const { clear } = useAuthStore()
  const navigate = useNavigate()
  return useMutation({
    mutationFn: authApi.logout,
    onSuccess: () => { clear(); navigate('/login') },
    onError: () => { clear(); navigate('/login') },
  })
}
