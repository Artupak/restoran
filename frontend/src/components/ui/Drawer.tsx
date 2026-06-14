import { ReactNode, useEffect, useRef } from 'react'
import { cn } from '../../lib/utils'

interface DrawerProps {
  isOpen: boolean
  onClose: () => void
  title?: string
  children: ReactNode
  position?: 'bottom' | 'right'
}

export function Drawer({ isOpen, onClose, title, children, position = 'bottom' }: DrawerProps) {
  const drawerRef = useRef<HTMLDivElement>(null)
  
  useEffect(() => {
    if (!isOpen) return
    
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    
    document.addEventListener('keydown', handleEscape)
    document.body.style.overflow = 'hidden'
    
    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = ''
    }
  }, [isOpen, onClose])
  
  if (!isOpen) return null
  
  const positions = {
    bottom: 'bottom-0 left-0 right-0 rounded-t-2xl',
    right: 'top-0 right-0 bottom-0 rounded-l-2xl',
  }
  
  return (
    <div className="fixed inset-0 z-50">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        ref={drawerRef}
        className={cn(
          'absolute bg-white shadow-xl border border-slate-200',
          positions[position],
          position === 'bottom' ? 'max-h-[80vh]' : 'w-full max-w-md',
          'animate-in slide-in-from-bottom duration-300'
        )}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? 'drawer-title' : undefined}
      >
        {title && (
          <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
            <h2 id="drawer-title" className="text-lg font-semibold text-slate-900">{title}</h2>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
              aria-label="Kapat"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        )}
        <div className="overflow-y-auto" style={{ maxHeight: position === 'bottom' ? 'calc(80vh - 60px)' : 'calc(100vh - 60px)' }}>
          <div className="p-6">{children}</div>
        </div>
      </div>
    </div>
  )
}

