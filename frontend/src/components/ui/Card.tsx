import { ReactNode } from 'react'
import { cn } from '../../lib/utils'

interface CardProps {
  children: ReactNode
  className?: string
  header?: ReactNode
  footer?: ReactNode
  onClick?: () => void
}

export function Card({ children, className, header, footer, onClick }: CardProps) {
  return (
    <div
      className={cn(
        'card-base',
        onClick && 'cursor-pointer hover-lift',
        className
      )}
      onClick={onClick}
    >
      {header && (
        <div className="px-6 py-4 border-b border-slate-200">
          {header}
        </div>
      )}
      <div className={cn('p-6', !header && !footer && 'p-6')}>
        {children}
      </div>
      {footer && (
        <div className="px-6 py-4 border-t border-slate-200 bg-slate-50/50 rounded-b-2xl">
          {footer}
        </div>
      )}
    </div>
  )
}

