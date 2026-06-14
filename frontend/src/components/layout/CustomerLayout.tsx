import { ReactNode } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '../ui/Button'
import { Badge } from '../ui/Badge'

interface CustomerLayoutProps {
  children: ReactNode
  cartCount?: number
}

export function CustomerLayout({ children, cartCount = 0 }: CustomerLayoutProps) {
  const navigate = useNavigate()
  
  return (
    <div className="min-h-screen">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm">
        <div className="container-standard">
          <div className="flex items-center justify-between h-20">
            <Link to="/kiosk" className="flex items-center gap-3 group">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-600 rounded-xl flex items-center justify-center text-white font-bold shadow-md group-hover:shadow-lg transition-shadow">
                R
              </div>
              <span className="text-2xl font-bold text-slate-900">RestoranAI</span>
            </Link>
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                onClick={() => navigate('/cart')}
                className="relative"
              >
                <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                Sepet
                {cartCount > 0 && (
                  <Badge
                    variant="danger"
                    className="absolute -top-1 -right-1 min-w-[22px] h-5 flex items-center justify-center text-xs"
                  >
                    {cartCount}
                  </Badge>
                )}
              </Button>
            </div>
          </div>
        </div>
      </header>
      <main>
        {children}
      </main>
    </div>
  )
}

