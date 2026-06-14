import { useState } from 'react'
import { type SubmitHandler, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useTranslation } from 'react-i18next'
import { useExpenses, useExpenseMutations } from '@/features/expenses/hooks'
import { useBusinesses } from '@/features/businesses/hooks'
import { useCategories } from '@/features/categories/hooks'
import { toMinor, formatMoney } from '@/lib/money'

const schema = z.object({
  title: z.string().min(1),
  amount: z.number().min(0),
  currency: z.enum(['MNT', 'USD']),
  date: z.string().min(1),
  business_id: z.number().nullable().optional(),
  category_id: z.number().nullable().optional(),
})

type FormData = z.infer<typeof schema>

export default function ExpensePage() {
  const { t } = useTranslation()
  const { data } = useExpenses()
  const { create, remove } = useExpenseMutations()
  const { data: businesses } = useBusinesses()
  const { data: categories } = useCategories('expense')
  const [open, setOpen] = useState(false)
  const [receipt, setReceipt] = useState<File | null>(null)

  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: '',
      amount: 0,
      currency: 'MNT',
      date: new Date().toISOString().slice(0, 10),
      business_id: null,
      category_id: null,
    },
  })

  const onSubmit: SubmitHandler<FormData> = (d) => {
    const fd = new FormData()
    fd.append('title', d.title)
    fd.append('amount', String(toMinor(d.amount)))
    fd.append('currency', d.currency)
    fd.append('date', d.date)
    if (d.business_id) fd.append('business_id', String(d.business_id))
    if (d.category_id) fd.append('category_id', String(d.category_id))
    if (receipt) fd.append('receipt', receipt)
    create.mutate(fd, {
      onSuccess: () => { form.reset(); setReceipt(null); setOpen(false) },
    })
  }

  const input = 'w-full rounded-md border border-border bg-transparent px-3 py-2 text-sm'

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-semibold">{t('nav.expenses')}</h1>
        <button
          className="rounded-md bg-primary px-3 py-1.5 text-sm text-primary-foreground"
          onClick={() => setOpen((v) => !v)}
        >
          + {t('nav.expenses')}
        </button>
      </div>

      {open && (
        <form onSubmit={form.handleSubmit(onSubmit)} className="grid grid-cols-2 gap-2 rounded-lg border border-border p-4 max-w-xl">
          <input className={input} placeholder="Title" {...form.register('title')} />
          <input
            className={input}
            type="number"
            step="0.01"
            placeholder="Amount"
            {...form.register('amount', { valueAsNumber: true })}
          />
          <select className={input} {...form.register('currency')}>
            <option value="MNT">MNT</option>
            <option value="USD">USD</option>
          </select>
          <input className={input} type="date" {...form.register('date')} />
          <select className={input} {...form.register('business_id', { setValueAs: (v) => v === '' ? null : Number(v) })}>
            <option value="">— Business —</option>
            {businesses?.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
          </select>
          <select className={input} {...form.register('category_id', { setValueAs: (v) => v === '' ? null : Number(v) })}>
            <option value="">— Category —</option>
            {categories?.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <div className="col-span-2 space-y-1">
            <label className="text-xs text-muted-foreground">Баримтын зураг (заавал биш)</label>
            <input
              className="block w-full text-sm text-muted-foreground file:mr-3 file:rounded-md file:border-0 file:bg-accent file:px-3 file:py-1.5 file:text-sm file:text-foreground hover:file:bg-accent/70"
              type="file"
              accept="image/*"
              onChange={(e) => setReceipt(e.target.files?.[0] ?? null)}
            />
            {receipt && <p className="text-xs text-emerald-500">✓ {receipt.name}</p>}
          </div>
          <button
            className="col-span-2 rounded-md bg-primary px-3 py-1.5 text-sm text-primary-foreground"
            disabled={create.isPending}
          >
            Save
          </button>
        </form>
      )}

      <div className="rounded-lg border border-border divide-y divide-border">
        {data?.data.length ? data.data.map((e) => (
          <div key={e.id} className="flex items-center justify-between px-4 py-3">
            <div>
              <div className="text-sm font-medium">{e.title}</div>
              <div className="text-xs text-muted-foreground">
                {e.date}
                {e.receipt_url && (
                  <a href={e.receipt_url} target="_blank" className="ml-2 underline">receipt</a>
                )}
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-rose-500">{formatMoney(e.amount, e.currency)}</span>
              <button className="text-xs text-destructive" onClick={() => remove.mutate(e.id)}>Delete</button>
            </div>
          </div>
        )) : (
          <div className="px-4 py-6 text-sm text-muted-foreground">No expenses yet.</div>
        )}
      </div>
    </div>
  )
}