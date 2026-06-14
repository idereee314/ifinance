import { AxiosError } from 'axios'
import { toast } from 'sonner'

/** Backend-ийн алдааны мессежийг гаргаж toast харуулна. */
export function notifyError(e: unknown, fallback = 'Алдаа гарлаа') {
  let msg = fallback
  if (e instanceof AxiosError) {
    const data = e.response?.data as { message?: string } | undefined
    msg = data?.message ?? fallback
  }
  toast.error(msg)
}

export { toast }
