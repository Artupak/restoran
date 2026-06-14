import { ReactNode } from 'react'
import { cn } from '../../lib/utils'

interface TableProps {
  children: ReactNode
  className?: string
}

export function Table({ children, className }: TableProps) {
  return (
    <div className="overflow-x-auto">
      <table className={cn('w-full border-collapse', className)}>
        {children}
      </table>
    </div>
  )
}

interface TableHeaderProps {
  children: ReactNode
  className?: string
}

export function TableHeader({ children, className }: TableHeaderProps) {
  return (
    <thead className={cn('bg-slate-50 border-b-2 border-slate-200 sticky top-0 z-10', className)}>
      {children}
    </thead>
  )
}

interface TableRowProps {
  children: ReactNode
  className?: string
  onClick?: () => void
}

export function TableRow({ children, className, onClick }: TableRowProps) {
  return (
    <tr
      className={cn(
        'border-b border-slate-100 hover:bg-slate-50 transition-colors',
        onClick && 'cursor-pointer',
        className
      )}
      onClick={onClick}
    >
      {children}
    </tr>
  )
}

interface TableCellProps {
  children: ReactNode
  className?: string
  header?: boolean
  colSpan?: number
}

export function TableCell({ children, className, header, colSpan }: TableCellProps) {
  const Component = header ? 'th' : 'td'
  return (
    <Component
      colSpan={colSpan}
      className={cn(
        'px-6 py-4 text-left',
        header && 'font-semibold text-slate-900 text-sm uppercase tracking-wider',
        !header && 'text-slate-700',
        className
      )}
    >
      {children}
    </Component>
  )
}

