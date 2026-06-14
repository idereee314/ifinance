import { type SubmitHandler, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Link } from 'react-router-dom'
import { useRegister } from '@/features/auth/hooks'
import { Zap } from 'lucide-react'

const schema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  password: z.string().min(8),
  password_confirmation: z.string().min(8),
}).refine((d) => d.password === d.password_confirmation, {
  message: 'Нууц үг таарахгүй байна',
  path: ['password_confirmation'],
})
type FormData = z.infer<typeof schema>

export default function RegisterPage() {
  const { mutate, isPending, error } = useRegister()
  const form = useForm<FormData>({ resolver: zodResolver(schema) })
  const onSubmit: SubmitHandler<FormData> = (d) => mutate(d)

  const input = 'w-full rounded-lg border border-border/50 bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500'

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-sm space-y-6">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center">
            <Zap size={18} className="text-white" strokeWidth={2.5} />
          </div>
          <div className="text-center">
            <h1 className="text-lg font-semibold">Хувийн CFO</h1>
            <p className="text-sm text-muted-foreground mt-0.5">Шинэ бүртгэл үүсгэх</p>
          </div>
        </div>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3">
          <div className="rounded-xl border border-border/50 bg-card p-5 space-y-3">
            <input className={input} placeholder="Нэр" {...form.register('name')} />
            <input className={input} type="email" placeholder="И-мэйл" {...form.register('email')} />
            <input className={input} type="password" placeholder="Нууц үг" {...form.register('password')} />
            <input className={input} type="password" placeholder="Нууц үг давтах" {...form.register('password_confirmation')} />
            {form.formState.errors.password_confirmation && (
              <p className="text-xs text-rose-500">{form.formState.errors.password_confirmation.message}</p>
            )}
            {error && <p className="text-xs text-rose-500">Бүртгэл үүсгэхэд алдаа гарлаа.</p>}
            <button
              className="w-full rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-emerald-600 transition-colors disabled:opacity-50"
              disabled={isPending}
            >
              {isPending ? 'Бүртгэж байна...' : 'Бүртгүүлэх'}
            </button>
          </div>
          <p className="text-center text-xs text-muted-foreground">
            Бүртгэл байна уу?{' '}
            <Link to="/login" className="text-emerald-500 hover:underline">Нэвтрэх</Link>
          </p>
        </form>
      </div>
    </div>
  )
}