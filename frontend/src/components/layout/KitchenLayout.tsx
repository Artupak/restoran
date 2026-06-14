import { ReactNode } from 'react'
import { Link } from 'react-router-dom'

interface KitchenLayoutProps {
  children: ReactNode
}

export function KitchenLayout({ children }: KitchenLayoutProps) {
  return (
    <div className="min-h-screen bg-dark-bg text-dark-text">
      <header className="bg-dark-surface border-b border-dark-border sticky top-0 z-40">
        <div className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-lg">
              R
            </div>
            <div>
              <h1 className="text-xl font-bold">Mutfak Ekranı</h1>
              <p className="text-sm text-muted">Gerçek zamanlı sipariş takibi</p>
            </div>
          </div>
          <Link
            to="/admin/dashboard"
            className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-600 transition-colors"
          >
            Admin Paneli
          </Link>
        </div>
      </header>
      <main className="p-6">{children}</main>
    </div>
  )
}

