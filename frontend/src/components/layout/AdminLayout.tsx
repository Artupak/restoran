import { ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { cn } from '../../lib/utils'

interface AdminLayoutProps {
  children: ReactNode
}

const navItems = [
  { path: '/admin/dashboard', label: 'Dashboard', icon: '📊' },
  { path: '/admin/orders', label: 'Siparişler', icon: '📦' },
  { path: '/admin/inventory', label: 'Stok', icon: '📋' },
  { path: '/admin/reports', label: 'Raporlar', icon: '📈' },
]

export function AdminLayout({ children }: AdminLayoutProps) {
  const location = useLocation()
  
  return (
    <div className="min-h-screen bg-slate-50 flex">
      <aside className="w-64 bg-white border-r border-slate-200 fixed h-screen shadow-sm">
        <div className="p-6 border-b border-slate-200">
          <Link to="/admin/dashboard" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-600 rounded-xl flex items-center justify-center text-white font-bold shadow-md group-hover:shadow-lg transition-shadow">
              R
            </div>
            <span className="text-lg font-bold text-slate-900">Admin Panel</span>
          </Link>
        </div>
        <nav className="p-4">
          <ul className="space-y-1">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path
              return (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className={cn(
                      'flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200',
                      isActive
                        ? 'bg-primary text-white font-semibold shadow-md shadow-primary/20'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    )}
                  >
                    <span className="text-xl">{item.icon}</span>
                    <span>{item.label}</span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      </aside>
      <div className="flex-1 ml-64">
        <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm">
          <div className="px-8 py-5 flex items-center justify-between">
            <h1 className="text-2xl font-bold text-slate-900">
              {navItems.find((item) => item.path === location.pathname)?.label || 'Admin'}
            </h1>
            <div className="flex items-center gap-4">
              <Link
                to="/kitchen"
                className="text-slate-600 hover:text-slate-900 transition-colors font-medium"
              >
                Mutfak Ekranı
              </Link>
              <Link
                to="/kiosk"
                className="text-slate-600 hover:text-slate-900 transition-colors font-medium"
              >
                Müşteri Görünümü
              </Link>
            </div>
          </div>
        </header>
        <main className="p-8">{children}</main>
      </div>
    </div>
  )
}

