import { useState } from 'react'
import { type SubmitHandler, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useTranslation } from 'react-i18next'
import { useIncome, useIncomeMutations } from '@/features/income/hooks'
import { useBusinesses } from '@/features/businesses/hooks'
import { useCategories } from '@/features/categories/hooks'
import { toMinor, formatMoney } from '@/lib/money'

const schema = z.object({
  title: z.string().min(1),
  amount: z.number().min(0),
  currency: z.enum(['MNT', 'USD']),
  source_type: z.string().min(1),
  date: z.string().min(1),
  business_id: z.number().nullable().optional(),
  category_id: z.number().nullable().optional(),
})

type FormData = z.infer<typeof schema>

export default function IncomePage() {
  const { t } = useTranslation()
  const { data } = useIncome()
  const { create, remove } = useIncomeMutations()
  const { data: businesses } = useBusinesses()
  const { data: categories } = useCategories('income')
  const [open, setOpen] = useState(false)

  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: '',
      amount: 0,
      currency: 'MNT',
      source_type: 'business',
      date: new Date().toISOString().slice(0, 10),
      business_id: null,
      category_id: null,
    },
  })

  const onSubmit: SubmitHandler<FormData> = (d) => {
    create.mutate(
      {
        title: d.title,
        amount: toMinor(d.amount),
        currency: d.currency,
        source_type: d.source_type,
        date: d.date,
        business_id: d.business_id ?? null,
        category_id: d.category_id ?? null,
        is_recurring: false,
        frequency: null,
        notes: null,
      },
      { onSuccess: () => { form.reset(); setOpen(false) } },
    )
  }

  const input = 'w-full rounded-md border border-border bg-transparent px-3 py-2 text-sm'

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-semibold">{t('nav.income')}</h1>
        <button
          className="rounded-md bg-primary px-3 py-1.5 text-sm text-primary-foreground"
          onClick={() => setOpen((v) => !v)}
        >
          + {t('nav.income')}
        </button>
      </div>

      {open && (
        <form onSubmit={form.handleSubmit(onSubmit)} className="grid grid-cols-2 gap-2 rounded-lg border border-border p-4 max-w-xl">
          <input className={input} placeholder="Title" {...form.register('title')} />
          <input className={input} type="number" step="0.01" placeholder="Amount" {...form.register('amount', { valueAsNumber: true })} />
          <select className={input} {...form.register('currency')}>
            <option value="MNT">MNT</option>
            <option value="USD">USD</option>
          </select>
          <input className={input} type="date" {...form.register('date')} />
          <input className={input} placeholder="Source type" {...form.register('source_type')} />
          <select className={input} {...form.register('business_id')}>
            <option value="">— Business —</option>
            {businesses?.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
          </select>
          <select className={input} {...form.register('category_id')}>
            <option value="">— Category —</option>
            {categories?.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <button
            className="col-span-2 rounded-md bg-primary px-3 py-1.5 text-sm text-primary-foreground"
            disabled={create.isPending}
          >
            Save
          </button>
        </form>
      )}

      <div className="rounded-lg border border-border divide-y divide-border">
        {data?.data.length ? data.data.map((i) => (
          <div key={i.id} className="flex items-center justify-between px-4 py-3">
            <div>
              <div className="text-sm font-medium">{i.title}</div>
              <div className="text-xs text-muted-foreground">{i.source_type} · {i.date}</div>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-emerald-500">{formatMoney(i.amount, i.currency)}</span>
              <button className="text-xs text-destructive" onClick={() => remove.mutate(i.id)}>Delete</button>
            </div>
          </div>
        )) : (
          <div className="px-4 py-6 text-sm text-muted-foreground">No income yet.</div>
        )}
      </div>
    </div>
  )
}