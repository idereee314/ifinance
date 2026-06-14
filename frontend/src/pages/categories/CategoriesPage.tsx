import { useState } from 'react'
import { type SubmitHandler, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useTranslation } from 'react-i18next'
import { useCategories, useCategoryMutations } from '@/features/categories/hooks'

const schema = z.object({
  type: z.enum(['income', 'expense']),
  name: z.string().min(1),
  color: z.string().min(1),
})
type FormData = z.infer<typeof schema>

const PALETTE = ['#10b981', '#f43f5e', '#3b82f6', '#a855f7', '#f59e0b', '#06b6d4', '#ec4899', '#64748b']

export default function CategoriesPage() {
  const { t } = useTranslation()
  const { data, isLoading } = useCategories()
  const { create, remove } = useCategoryMutations()
  const [open, setOpen] = useState(false)

  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { type: 'income', name: '', color: PALETTE[0] },
  })
  const selectedColor = form.watch('color')

  const onSubmit: SubmitHandler<FormData> = (d) =>
    create.mutate(
      { type: d.type, name: d.name, color: d.color, parent_id: null },
      { onSuccess: () => { form.reset({ type: d.type, name: '', color: PALETTE[0] }); setOpen(false) } },
    )

  const income = data?.filter((c) => c.type === 'income') ?? []
  const expense = data?.filter((c) => c.type === 'expense') ?? []
  const input = 'w-full rounded-md border border-border bg-transparent px-3 py-2 text-sm'

  const list = (title: string, items: typeof income, tone: string) => (
    <div className="rounded-xl border border-border/50 bg-card p-4">
      <h2 className="text-sm font-medium mb-3">{title}</h2>
      {items.length ? (
        <div className="space-y-1.5">
          {items.map((c) => (
            <div key={c.id} className="flex items-center justify-between rounded-lg px-2 py-1.5 hover:bg-accent/40">
              <div className="flex items-center gap-2.5">
                <span className="h-3 w-3 rounded-full" style={{ background: c.color ?? '#64748b' }} />
                <span className="text-sm">{c.name}</span>
              </div>
              <button className="text-xs text-muted-foreground hover:text-rose-500" onClick={() => remove.mutate(c.id)}>
                Устгах
              </button>
            </div>
          ))}
        </div>
      ) : (
        <p className={`text-sm ${tone}`}>Хоосон байна.</p>
      )}
    </div>
  )

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold">{t('nav.categories')}</h1>
          <p className="text-sm text-muted-foreground mt-0.5">Орлого, зарлагын ангилал</p>
        </div>
        <button
          className="rounded-md bg-emerald-500 px-3 py-1.5 text-sm font-medium text-white hover:bg-emerald-600 transition-colors"
          onClick={() => setOpen((v) => !v)}
        >
          + {t('nav.categories')}
        </button>
      </div>

      {open && (
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3 rounded-xl border border-border/50 bg-card p-4 max-w-sm">
          <select className={input} {...form.register('type')}>
            <option value="income">Орлого</option>
            <option value="expense">Зарлага</option>
          </select>
          <input className={input} placeholder="Ангиллын нэр" {...form.register('name')} />
          <div className="flex flex-wrap gap-2">
            {PALETTE.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => form.setValue('color', c)}
                className="h-7 w-7 rounded-full border-2 transition-transform"
                style={{ background: c, borderColor: selectedColor === c ? '#fff' : 'transparent', transform: selectedColor === c ? 'scale(1.15)' : 'none' }}
              />
            ))}
          </div>
          <button
            className="w-full rounded-md bg-emerald-500 px-3 py-2 text-sm font-medium text-white hover:bg-emerald-600 transition-colors disabled:opacity-50"
            disabled={create.isPending}
          >
            {create.isPending ? 'Хадгалж байна…' : 'Хадгалах'}
          </button>
        </form>
      )}

      {isLoading ? (
        <p className="text-sm text-muted-foreground">Уншиж байна…</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {list('Орлогын ангилал', income, 'text-emerald-500/70')}
          {list('Зарлагын ангилал', expense, 'text-rose-500/70')}
        </div>
      )}
    </div>
  )
}
