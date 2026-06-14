import { Outlet, NavLink } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useTheme } from '@/providers/theme-provider'
import {
  LayoutDashboard,
  TrendingUp,
  TrendingDown,
  Briefcase,
  BarChart2,
  Settings,
  Sun,
  Moon,
  Zap,
} from 'lucide-react'

const links = [
  { key: 'dashboard', icon: LayoutDashboard },
  { key: 'income', icon: TrendingUp },
  { key: 'expenses', icon: TrendingDown },
  { key: 'businesses', icon: Briefcase },
  { key: 'analytics', icon: BarChart2 },
  { key: 'settings', icon: Settings },
] as const

export default function AppLayout() {
  const { t } = useTranslation()
  const { theme, toggle } = useTheme()

  return (
    <div className="min-h-screen bg-background text-foreground flex font-sans">
      {/* Sidebar */}
      <aside className="w-56 shrink-0 flex flex-col border-r border-border/50 bg-background/80 backdrop-blur-sm">
        {/* Logo */}
        <div className="flex items-center gap-2 px-5 py-5 border-b border-border/40">
          <div className="w-7 h-7 rounded-lg bg-emerald-500 flex items-center justify-center">
            <Zap size={14} className="text-white" strokeWidth={2.5} />
          </div>
          <span className="text-sm font-semibold tracking-tight">{t('app.name')}</span>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-0.5">
          {links.map(({ key, icon: Icon }) => (
            <NavLink
              key={key}
              to={`/${key}`}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
                  isActive
                    ? 'bg-emerald-500/10 text-emerald-500 font-medium'
                    : 'text-muted-foreground hover:text-foreground hover:bg-accent/50'
                }`
              }
            >
              <Icon size={16} strokeWidth={1.75} />
              {t(`nav.${key}`)}
            </NavLink>
          ))}
        </nav>

        {/* Bottom */}
        <div className="px-3 pb-4">
          <div className="rounded-lg bg-emerald-500/5 border border-emerald-500/10 px-3 py-2.5">
            <p className="text-xs text-muted-foreground">Personal CFO</p>
            <p className="text-xs font-medium text-emerald-500 mt-0.5">Active</p>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="h-14 shrink-0 flex items-center justify-between px-6 border-b border-border/40 bg-background/60 backdrop-blur-sm">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs text-muted-foreground">Live</span>
          </div>
          <button
            onClick={toggle}
            className="w-8 h-8 rounded-lg flex items-center justify-center border border-border/50 hover:bg-accent/50 transition-colors"
          >
            {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
          </button>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}