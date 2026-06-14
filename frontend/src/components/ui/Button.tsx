import { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '../../lib/utils'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  children: ReactNode
}

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: ButtonProps) {
  const baseStyles = 'font-medium rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]'
  
  const variants = {
    primary: 'bg-primary text-white hover:bg-primary-600 shadow-sm hover:shadow-md hover:-translate-y-0.5',
    secondary: 'bg-accent text-white hover:bg-green-600 shadow-sm hover:shadow-md hover:-translate-y-0.5',
    outline: 'border-2 border-primary text-primary hover:bg-primary/10 hover:border-primary-600',
    ghost: 'text-text hover:bg-slate-100 active:bg-slate-200',
    danger: 'bg-danger text-white hover:bg-red-600 shadow-sm hover:shadow-md hover:-translate-y-0.5',
  }
  
  const sizes = {
    sm: 'px-3 py-2 text-sm min-h-[36px]',
    md: 'px-4 py-2.5 text-base min-h-[44px]',
    lg: 'px-6 py-3.5 text-base min-h-[52px] font-semibold',
  }
  
  return (
    <button
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  )
}

