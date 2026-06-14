import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useTranslation } from 'react-i18next'
import { useBusinesses, useBusinessMutations } from '@/features/businesses/hooks'

const schema = z.object({
  name: z.string().min(1),
  type: z.string().min(1),
  currency: z.enum(['MNT', 'USD']),
  status: z.enum(['active', 'paused', 'archived']),
})
type FormData = z.infer<typeof schema>

export default function BusinessesPage() {
  const { t } = useTranslation()
  const { data, isLoading } = useBusinesses()
  const { create, remove } = useBusinessMutations()
  const [open, setOpen] = useState(false)

  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { name: '', type: '', currency: 'MNT', status: 'active' },
  })

  const onSubmit = (d: FormData) => create.mutate(d, { onSuccess: () => { form.reset(); setOpen(false) } })

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-semibold">{t('nav.businesses')}</h1>
        <button className="rounded-md bg-primary px-3 py-1.5 text-sm text-primary-foreground" onClick={() => setOpen((v) => !v)}>+ {t('nav.businesses')}</button>
      </div>

      {open && (
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-2 rounded-lg border border-border p-4 max-w-sm">
          <input className="w-full rounded-md border border-border bg-transparent px-3 py-2 text-sm" placeholder="Name" {...form.register('name')} />
          <input className="w-full rounded-md border border-border bg-transparent px-3 py-2 text-sm" placeholder="Type" {...form.register('type')} />
          <select className="w-full rounded-md border border-border bg-transparent px-3 py-2 text-sm" {...form.register('currency')}>
            <option value="MNT">MNT</option><option value="USD">USD</option>
          </select>
          <button className="rounded-md bg-primary px-3 py-1.5 text-sm text-primary-foreground" disabled={create.isPending}>Save</button>
        </form>
      )}

      {isLoading ? <p className="text-sm text-muted-foreground">Loading…</p> : (
        <div className="rounded-lg border border-border divide-y divide-border">
          {data?.length ? data.map((b) => (
            <div key={b.id} className="flex items-center justify-between px-4 py-3">
              <div>
                <div className="text-sm font-medium">{b.name}</div>
                <div className="text-xs text-muted-foreground">{b.type} · {b.currency} · {b.status}</div>
              </div>
              <button className="text-xs text-destructive" onClick={() => remove.mutate(b.id)}>Delete</button>
            </div>
          )) : <div className="px-4 py-6 text-sm text-muted-foreground">No businesses yet.</div>}
        </div>
      )}
    </div>
  )
}