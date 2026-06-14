import { Toaster as Sonner } from 'sonner'
import { useTheme } from '@/providers/theme-provider'

export function Toaster() {
  const { theme } = useTheme()
  return <Sonner theme={theme} richColors closeButton position="top-right" />
}
