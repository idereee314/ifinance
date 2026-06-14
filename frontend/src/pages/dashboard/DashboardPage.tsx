import { useDashboard } from '@/features/dashboard/hooks'
import { formatMoney } from '@/lib/money'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend,
} from 'recharts'
import {
  TrendingUp, TrendingDown, DollarSign,
  RefreshCw, Sparkles, Building2,
} from 'lucide-react'

export default function DashboardPage() {
  const { data, isLoading } = useDashboard()

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-5 h-5 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  const kpis = [
    {
      label: 'Нийт орлого',
      value: data?.income ?? 0,
      icon: TrendingUp,
      color: 'text-emerald-500',
      bg: 'bg-emerald-500/10',
    },
    {
      label: 'Нийт зарлага',
      value: data?.expenses ?? 0,
      icon: TrendingDown,
      color: 'text-rose-500',
      bg: 'bg-rose-500/10',
    },
    {
      label: 'Цэвэр ашиг',
      value: data?.profit ?? 0,
      icon: DollarSign,
      color: 'text-blue-500',
      bg: 'bg-blue-500/10',
    },
    {
      label: 'Тогтмол орлого',
      value: data?.recurring_income ?? 0,
      icon: RefreshCw,
      color: 'text-violet-500',
      bg: 'bg-violet-500/10',
    },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-xl font-semibold">Хяналтын самбар</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Энэ жилийн санхүүгийн дүн</p>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-4 gap-4">
        {kpis.map((k) => (
          <div key={k.label} className="rounded-xl border border-border/50 bg-card p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">{k.label}</span>
              <div className={`w-7 h-7 rounded-lg ${k.bg} flex items-center justify-center`}>
                <k.icon size={14} className={k.color} />
              </div>
            </div>
            <div className={`text-xl font-bold ${k.color}`}>
              {formatMoney(k.value)}
            </div>
          </div>
        ))}
      </div>

      {/* Chart + AI */}
      <div className="grid grid-cols-3 gap-4">
        {/* Cashflow Chart */}
        <div className="col-span-2 rounded-xl border border-border/50 bg-card p-4">
          <h2 className="text-sm font-medium mb-4">Мөнгөн урсгал</h2>
          {data?.cashflow?.length ? (
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={data.cashflow} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="income" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="expenses" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#6b7280' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#6b7280' }} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v / 100000).toFixed(0)}k`} />
                <Tooltip
                  contentStyle={{ background: '#1a1a1a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, fontSize: 12 }}
                  formatter={(v: unknown) => formatMoney(v as number)}
                />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Area type="monotone" dataKey="income" name="Орлого" stroke="#10b981" strokeWidth={1.5} fill="url(#income)" />
                <Area type="monotone" dataKey="expenses" name="Зарлага" stroke="#f43f5e" strokeWidth={1.5} fill="url(#expenses)" />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-52 flex items-center justify-center text-sm text-muted-foreground">
              Өгөгдөл байхгүй
            </div>
          )}
        </div>

        {/* AI Insight */}
        <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4 space-y-3">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-emerald-500/20 flex items-center justify-center">
              <Sparkles size={12} className="text-emerald-500" />
            </div>
            <span className="text-sm font-medium">AI Шинжилгээ</span>
          </div>
          <div className="space-y-2">
            {data?.profit != null && (
              <div className="rounded-lg bg-background/50 p-3">
                <p className="text-xs text-muted-foreground">Санхүүгийн байдал</p>
                <p className="text-sm font-medium mt-1">
                  {data.profit > 0
                    ? '✅ Ашигтай байна'
                    : '⚠️ Алдагдалтай байна'}
                </p>
              </div>
            )}
            {data?.businesses?.[0] && (
              <div className="rounded-lg bg-background/50 p-3">
                <p className="text-xs text-muted-foreground">Шилдэг бизнес</p>
                <p className="text-sm font-medium mt-1">🏆 {data.businesses[0].name}</p>
              </div>
            )}
            <div className="rounded-lg bg-background/50 p-3">
              <p className="text-xs text-muted-foreground">Зөвлөмж</p>
              <p className="text-sm mt-1">
                {(data?.expenses ?? 0) > (data?.income ?? 0)
                  ? '📉 Зарлагаа бууруулах шаардлагатай'
                  : '📈 Орлогын эх үүсвэрээ нэмэгдүүлэх боломжтой'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Business Breakdown */}
      <div className="rounded-xl border border-border/50 bg-card p-4">
        <div className="flex items-center gap-2 mb-4">
          <Building2 size={15} className="text-muted-foreground" />
          <h2 className="text-sm font-medium">Бизнесүүдийн дүн</h2>
        </div>
        {data?.businesses?.length ? (
          <div className="divide-y divide-border/40">
            <div className="grid grid-cols-4 pb-2 text-xs text-muted-foreground">
              <span>Бизнес</span>
              <span className="text-right">Орлого</span>
              <span className="text-right">Зарлага</span>
              <span className="text-right">Ашиг</span>
            </div>
            {data.businesses.map((b) => (
              <div key={b.id} className="grid grid-cols-4 py-2.5 text-sm">
                <div>
                  <span className="font-medium">{b.name}</span>
                  <span className="ml-2 text-xs text-muted-foreground">{b.type}</span>
                </div>
                <span className="text-right text-emerald-500">{formatMoney(b.income)}</span>
                <span className="text-right text-rose-500">{formatMoney(b.expenses)}</span>
                <span className={`text-right font-medium ${b.profit >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                  {formatMoney(b.profit)}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-6 text-center text-sm text-muted-foreground">
            Бизнес байхгүй байна
          </div>
        )}
      </div>
    </div>
  )
}